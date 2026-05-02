import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ScannerPage from './pages/ScannerPage';
import ForensicDashboard from './pages/ForensicDashboard';
import LitigationPackage from './pages/LitigationPackage';
import LegalDisclaimer from './components/LegalDisclaimer';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/forensic/:documentId" element={<ForensicDashboard />} />
          <Route path="/litigation/:documentId" element={<LitigationPackage />} />
        </Routes>
        <LegalDisclaimer />
      </div>
    </BrowserRouter>
  );
}

export default App;
