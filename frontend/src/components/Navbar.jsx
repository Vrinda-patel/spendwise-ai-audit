import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-lg shadow-inner"></div>
              <span className="font-extrabold text-xl font-sans tracking-tight text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-indigo-700">
                MediSync
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 font-medium hidden sm:block">
              Welcome, <span className="text-purple-700 font-semibold">{user.name}</span> <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full ml-1">{user.role}</span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors focus:ring-2 focus:ring-gray-400 focus:outline-none"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
