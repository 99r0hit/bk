// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import BossDashboard from './pages/BossDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NotAuthorized from './pages/NotAuthorized';
import OpportunityForm from './components/OpportunityForm';
import VisitForm from './components/VisitForm'; // future


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
      <Route path="/boss-dashboard" element={<BossDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/unauthorized" element={<NotAuthorized />} />
       <Route path="/opportunities" element={<OpportunityForm />} />
    <Route path="/visits" element={<VisitForm />} />
    </Routes>
  );
}

export default App;
