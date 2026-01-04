import React from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';
import { Link } from 'react-router-dom';

const Home = () => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        try {
            // Endpoint defined in .logoutUrl("/api/auth/logout")
            await api.post('/api/auth/logout');
            logout();
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Movie App Demo</h1>

            {user ? (
                <div>
                    <h3>Welcome, {user}!</h3>
                    <button onClick={handleLogout}>Logout</button>
                    <hr />
                    {/* Test a protected route */}
                    <button onClick={() => api.get('/api/movies').then(res => console.log(res.data))}>
                        Fetch Movies (Check Console)
                    </button>
                </div>
            ) : (
                <div>
                    <p>You are not logged in.</p>
                    <Link to="/login"><button>Login</button></Link>
                    <Link to="/signup"><button style={{ marginLeft: '10px' }}>Sign Up</button></Link>
                </div>
            )}
        </div>
    );
};

export default Home;