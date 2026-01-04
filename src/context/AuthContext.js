import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // Initialize state from localStorage so refreshing doesn't log you out visually
    const [user, setUser] = useState(() => {
        return localStorage.getItem("user") || null;
    });

    const login = (username) => {
        setUser(username);
        localStorage.setItem("user", username);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);