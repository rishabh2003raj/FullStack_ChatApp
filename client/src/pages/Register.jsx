import React, { useState } from 'react';
import { useRegisterUserMutation } from '../api/apiSlice';
import { useNavigate } from 'react-router-dom';
import './Register.css';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [registerUser] = useRegisterUserMutation();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerUser({ username, password });
    navigate('/');
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>Register</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
