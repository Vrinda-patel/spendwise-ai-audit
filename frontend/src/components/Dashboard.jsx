import React, { useState, useEffect } from 'react';
import api from '../api';
import Navbar from './Navbar';

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [apptsRes, docsRes] = await Promise.all([
        api.get('/appointments'),
        user.role === 'Patient' ? api.get('/users/doctors') : Promise.resolve({ data: [] })
      ]);
      setAppointments(apptsRes.data);
      if (user.role === 'Patient') setDoctors(docsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !selectedDate) return;
    try {
      await api.post('/appointments/book', { doctorId: selectedDoctor, date: selectedDate });
      fetchData(); // refresh list
      setSelectedDoctor('');
      setSelectedDate('');
    } catch (err) {
      console.error(err);
      alert('Failed to book appointment');
    }
  };

  const handleCancel = async (id) => {
    try {
      await api.put(`/appointments/cancel/${id}`);
      fetchData(); // refresh
    } catch (err) {
      console.error(err);
      alert('Failed to cancel appointment');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content Area (Appointments List) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  Your Appointments
                </h3>
                
                {appointments.length === 0 ? (
                  <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    No appointments scheduled yet.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((appt) => (
                      <div key={appt.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-shadow">
                        <div className="mb-4 sm:mb-0">
                          <div className="font-semibold text-gray-800 text-lg">
                            {new Date(appt.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                          </div>
                          <div className="text-sm text-gray-500 mt-1 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            {new Date(appt.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <div className="text-sm font-medium text-indigo-600 mt-2">
                            {user.role === 'Patient' ? `Doctor: ${appt.doctor?.name}` : `Patient: ${appt.patient?.name}`}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 w-full sm:w-auto">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold w-full sm:w-auto text-center ${appt.status === 'Booked' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {appt.status}
                          </span>
                          {appt.status === 'Booked' && (
                            <button 
                              onClick={() => handleCancel(appt.id)}
                              className="px-4 py-2 text-sm text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors w-full sm:w-auto font-medium"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar (Booking form for patients) */}
            <div className="lg:col-span-1">
              {user.role === 'Patient' && (
                <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl shadow-lg p-6 text-white sticky top-8">
                  <h3 className="text-xl font-bold mb-6 flex items-center">
                    <svg className="w-6 h-6 mr-2 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                    Book Appointment
                  </h3>
                  <form onSubmit={handleBook} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-purple-100 mb-2">Select Doctor</label>
                      <select 
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all backdrop-blur-sm"
                        value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}
                        style={{ color: selectedDoctor ? 'white' : '#cbd5e1' }}
                      >
                        <option value="" disabled className="text-gray-800">Choose a specialist</option>
                        {doctors.map(doc => (
                          <option key={doc.id} value={doc.id} className="text-gray-800">
                            Dr. {doc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-purple-100 mb-2">Date & Time</label>
                      <input 
                        type="datetime-local" required
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all placeholder-white/50"
                        value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="w-full py-3 px-4 bg-white text-purple-700 hover:bg-gray-50 font-bold rounded-xl shadow transition-colors mt-4">
                      Confirm Booking
                    </button>
                  </form>
                </div>
              )}
              
              {user.role === 'Doctor' && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 relative z-10">Doctor Portal</h3>
                  <p className="text-gray-500 text-sm mb-4 relative z-10">Manage your daily schedule effectively.</p>
                  <div className="flex items-center space-x-2 text-indigo-600 bg-indigo-50 p-3 rounded-lg">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <span className="font-semibold text-sm">System is online</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
