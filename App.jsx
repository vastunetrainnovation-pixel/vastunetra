import { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Leads from './pages/Leads';
import Visit from './pages/Visit';
import Attendance from './pages/Attendance';
import Profile from './pages/Profile';

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token && window.location.pathname !== '/login') {
      navigate('/login');
    } else if (token && window.location.pathname === '/login') {
      navigate('/leads');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/visit/:leadId" element={<Visit />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      {localStorage.getItem('token') && (
        <nav className="fixed bottom-0 w-full bg-gray-900 p-4 flex justify-around">
          <button onClick={() => navigate('/leads')} className="text-white">Leads</button>
          <button onClick={() => navigate('/attendance')} className="text-white">Attendance</button>
          <button onClick={() => navigate('/profile')} className="text-white">Profile</button>
        </nav>
      )}
    </div>
  );
}

export default App;
