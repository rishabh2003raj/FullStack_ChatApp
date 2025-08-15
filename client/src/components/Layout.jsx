import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div>
      <header style={{
        backgroundColor: '#2c3e50',
        padding: '15px 30px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between'
      }}>
        <h2>ChatApp</h2>
        <div>
          {!user ? (
            <>
              <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Login</Link>
              <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
            </>
          ) : (
            <>
              <span style={{ marginRight: '20px' }}>Hi, {user.username}</span>
              <button onClick={handleLogout} style={{ padding: '6px 12px', cursor: 'pointer' }}>Logout</button>
            </>
          )}
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
