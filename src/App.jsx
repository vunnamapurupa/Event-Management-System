import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import CreateEventForm from './components/CreateEventForm';
import EventList from './components/EventList';
import EventDetails from './components/EventDetails';
import 'bootstrap/dist/css/bootstrap.min.css';
import EditEventForm from './components/EditEventForm';
import Dashboard from './components/Dashboard';
import './App.css';

function MainApp() {
  const [showLogin, setShowLogin] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const role = localStorage.getItem('role');
  const email = localStorage.getItem('email');

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  const handleEventCreated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (!email) {
    return (
      <div className="auth-page">
        <div className="container py-5">
          <div className="text-center mb-4">
            <h1 className="mb-1">🎉 Event Management System</h1>
            <button className="btn btn-link" onClick={() => setShowLogin(!showLogin)}>
              {showLogin ? 'Need an account? Register' : 'Already have an account? Login'}
            </button>
          </div>
          {showLogin ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    );
  }

  const navLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'active-tab' : ''}`;

  return (
    <div className="container-fluid px-0">
      <div className="app-navbar d-flex justify-content-between align-items-center">
        <Link to="/" className="brand text-decoration-none text-white">🎉 Event Management System</Link>
        <div className="d-flex align-items-center gap-3">
          <span>{email} ({role})</span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {role === 'ADMIN' && (
        <div className="sub-nav mb-4">
          <div className="container">
            <NavLink to="/" end className={navLinkClass}>Events</NavLink>
            <NavLink to="/create-event" className={navLinkClass}>Create Event</NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
          </div>
        </div>
      )}

      <div className="container">
        <Routes>
          <Route path="/" element={<EventList key={refreshKey} />} />
          <Route
            path="/create-event"
            element={
              role === 'ADMIN'
                ? <CreateEventForm onEventCreated={handleEventCreated} />
                : <p>Access denied.</p>
            }
          />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/edit" element={<EditEventForm />} />
          <Route path="/dashboard" element={role === 'ADMIN' ? <Dashboard /> : <p>Access denied.</p>} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}

export default App;