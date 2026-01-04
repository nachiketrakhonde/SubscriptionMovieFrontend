import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // This endpoint corresponds to .requestMatchers("/api/auth/signup")
            await api.post('/api/auth/signup', {
                username,
                password,
                role: "USER" // Optional: depends on your backend logic
            });
            alert('Signup successful! Please login.');
            navigate('/login');
        } catch (err) {
            alert('Signup failed.');
            console.error(err);
        }
    };

    return (
        <div style={{ maxWidth: '300px', margin: 'auto' }}>
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input type="text" onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Signup;