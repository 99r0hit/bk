// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    const response = await fetch('https://simp-bk.onrender.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (data.success) {
      const user = data.user;
      
      localStorage.setItem('userEmail', user.email);
      localStorage.setItem('userRole', user.role); // store role
      localStorage.setItem('user_id', user.id);
      localStorage.setItem('user', JSON.stringify(user));
      // localStorage.setItem('token', token);
      // const userId = localStorage.getItem("user_id");
      
      setMsg('✅ Login successful!');
      
      // redirect based on role
      switch (user.role) {
        case 'employee':
          navigate('/employee-dashboard');
          break;
        case 'boss':
          navigate('/boss-dashboard');
          break;
        case 'admin':
          navigate('/admin-dashboard');
          break;
        default:
          navigate('/unauthorized');
      }
    } else {
      setMsg('❌ Invalid credentials');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h3 className="text-center mb-4">Hi, Please Login</h3>

      <div className="mb-3">
        <label className="form-label">Email:</label>
        <input
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password:</label>
        <input
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button className="btn btn-primary w-100" onClick={handleLogin}>
        Login
      </button>

      {msg && <div className="alert alert-info mt-3">{msg}</div>}
    </div>
  );
};

export default Login;
