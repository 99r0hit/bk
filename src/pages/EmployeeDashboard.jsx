// src/pages/EmployeeDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from "../supabaseClient";


const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Employee');
  const [opportunities, setOpportunities] = useState([]);
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser && storedUser.name) {
      setUserName(storedUser.name);
    }

    fetchOpportunities();
    fetchVisits();
  }, []);

  
  const fetchOpportunities = async () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if (!storedUser || !storedUser.id) {
    console.error("User not found in local storage.");
    return;
  }

  try {
    const { data, error } = await supabase
      .from("opportunities")
      .select(`
        id,
        project,
        description,
        notes,
        stage,
        created_at,
        customer (name)
      `)
      .eq("user_id", storedUser.id); // ✅ only this user's data

    if (error) {
      console.error("Error fetching opportunities:", error.message);
    } else {
      setOpportunities(data);
    }
  } catch (err) {
    console.error("Unexpected error fetching opportunities:", err);
  }
};
  // const fetchOpportunities = async () => {
  //   try {
  //     const email = localStorage.getItem('userEmail');
  //     const res = await fetch('https://simp-bk.onrender.com/opportunities', {
  //     method: 'GET',
  //     headers: {
  //       'Content-Type': 'application/json',
  //       'x-user-email': email  // 👈 Include the custom header
  //     }
  //   });

  //   if (!res.ok) {
  //     throw new Error(`HTTP error! Status: ${res.status}`);
  //   }
  //     const data = await res.json();
  //     setOpportunities(data);
  //   } catch (err) {
  //     console.error('Error fetching opportunities:', err);
  //   }
  // };

  const fetchVisits = async () => {
    
  const storedUser1 = JSON.parse(localStorage.getItem("user"));
  if (!storedUser1 || !storedUser1.id) {
    console.error("User not found in local storage.");
    return;
  }

  try {
    const { data, error } = await supabase
      .from("visits")
      .select("*")
      // .eq("user_id", storedUser1.id);
  // .eq("user_id", storedUser.id);
  
    if (error) {
      console.error("Error fetching visits:", error.message);
    } else {
      setVisits(data);
    }
  } catch (err) {
    console.error("Unexpected error fetching visits:", err);
  }
};


  // const fetchVisits = async () => {
  //   try {
  //     const email = localStorage.getItem('userEmail');
  //     const res = await fetch('https://simp-bk.onrender.com/visits',{
  //     method: 'GET',
  //     headers: {
  //       'Content-Type': 'application/json',
  //       'x-user-email': email  // 👈 Include the custom header
  //     }
  //   });

  //   if (!res.ok) {
  //     throw new Error(`HTTP error! Status: ${res.status}`);
  //   }
  //     const data = await res.json();
  //     setVisits(data);
  //   } catch (err) {
  //     console.error('Error fetching visits:', err);
  //   }
  // };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="container mt-4">
      {/* Header with Logout */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Welcome, {userName}!</h2>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      {/* Navigation Cards */}
      <div className="row mb-5">
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm" onClick={() => navigate('/opportunities')} style={{ cursor: 'pointer' }}>
            <div className="card-body text-center">
              <h5 className="card-title">Opportunities</h5>
              <p className="card-text">Add or manage sales opportunities</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm" onClick={() => navigate('/visits')} style={{ cursor: 'pointer' }}>
            <div className="card-body text-center">
              <h5 className="card-title">Visits</h5>
              <p className="card-text">Log or plan your customer visits</p>
            </div>
          </div>
        </div>
      </div>

      {/* Opportunities Table */}
      <div className="mb-5">
        <h4 className="mb-3">Your Opportunities</h4>
        {opportunities.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr>
                  {/* <th>ID</th> */}
                  <th>Customer</th>
                  <th>Project</th>
                  <th>Stage</th>
                  <th>description</th>
                  <th>notes</th>

                </tr>
              </thead>
              <tbody>
                {opportunities.map(opp => (
                  <tr key={opp.id}>
                    {/* <td>{opp.id}</td> */}
                    <td>{opp.custome?.name || 'Unknown'}</td>
                    <td>{opp.project}</td>
                    <td>{opp.stage}</td>
                    <td>{opp.description}</td>
                    <td>{opp.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>No opportunities found.</p>}
      </div>

      {/* Visits Table */}
      <div className="mb-5">
        <h4 className="mb-3">Your Visits</h4>
        {visits.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr>
                  {/* <th>ID</th> */}
                  <th>Customer</th>
                  <th>Purpose</th>
                  <th>Notes</th>
                  <th>Visit Date</th>
                </tr>
              </thead>
              <tbody>
                {visits.map(visit => (
                  <tr key={visit.id}>
                    {/* <td>{visit.id}</td> */}
                    <td>{visit.customer?.name || 'Unknown'}</td>
                    <td>{visit.purpose}</td>
                    <td>{visit.notes}</td>
                    <td>{visit.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>No visits found.</p>}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
