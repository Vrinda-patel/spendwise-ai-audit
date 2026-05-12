import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuditDashboard from './pages/AuditDashboard';
import ResultsPage from './pages/ResultsPage';
import PublicReportPage from './pages/PublicReportPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen selection:bg-primary/30 flex flex-col">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/audit" element={<AuditDashboard />} />
          <Route path="/results/:id" element={<ResultsPage />} />
          <Route path="/report/:id" element={<PublicReportPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
