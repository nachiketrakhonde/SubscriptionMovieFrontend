import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    // Helper to check if user is Admin
    // Ensure your backend login response sends roles, and AuthContext stores them!
    const isAdmin = user && user.roles && user.roles.includes("ROLE_ADMIN");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await api.get('/api/movies');
                setMovies(response.data);
            } catch (err) {
                console.error("Failed to fetch movies", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    const handleLogout = async () => {
        try {
            await api.post('/api/auth/logout');
            logout();
            navigate('/login');
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    // --- STYLES (Dark/Glass Theme) ---
    const styles = {
        container: {
            minHeight: '100vh',
            background: 'radial-gradient(circle at top right, #1e293b, #0f172a)',
            fontFamily: "'Segoe UI', sans-serif",
            color: 'white',
            paddingBottom: '50px',
            position: 'relative',
            overflowX: 'hidden'
        },
        navbar: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 40px',
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        },
        logo: {
            fontSize: '1.5rem',
            fontWeight: 'bold',
            background: '-webkit-linear-gradient(45deg, #60a5fa, #c084fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textDecoration: 'none'
        },
        navButtons: {
            display: 'flex',
            gap: '15px'
        },
        btnPrimary: {
            padding: '10px 20px',
            background: 'linear-gradient(to right, #2563eb, #7c3aed)',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '600',
            cursor: 'pointer',
            textDecoration: 'none',
            fontSize: '0.9rem',
            transition: 'transform 0.2s'
        },
        btnOutline: {
            padding: '10px 20px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '8px',
            color: '#cbd5e1',
            cursor: 'pointer',
            textDecoration: 'none',
            fontSize: '0.9rem'
        },
        header: {
            textAlign: 'center',
            padding: '60px 20px',
        },
        title: {
            fontSize: '3rem',
            marginBottom: '10px',
            background: '-webkit-linear-gradient(to right, #fff, #94a3b8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '30px',
            padding: '0 40px',
            maxWidth: '1200px',
            margin: '0 auto'
        },
        card: {
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            display: 'flex',
            flexDirection: 'column'
        },
        cardImage: {
            width: '100%',
            height: '350px',
            objectFit: 'cover',
            backgroundColor: '#1e293b' // Placeholder color
        },
        cardContent: {
            padding: '20px',
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column'
        },
        movieTitle: {
            fontSize: '1.25rem',
            fontWeight: 'bold',
            marginBottom: '5px'
        },
        movieMeta: {
            color: '#94a3b8',
            fontSize: '0.85rem',
            marginBottom: '15px'
        },
        actionArea: {
            marginTop: 'auto',
            paddingTop: '15px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        },
        fab: {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px',
            boxShadow: '0 10px 25px rgba(245, 158, 11, 0.4)',
            cursor: 'pointer',
            border: 'none',
            zIndex: 50
        }
    };

    return (
        <div style={styles.container}>
            {/* Navbar */}
            <nav style={styles.navbar}>
                <Link to="/" style={styles.logo}>MovieApp</Link>
                <div style={styles.navButtons}>
                    {user ? (
                        <>
                            <span style={{ display: 'flex', alignItems: 'center', marginRight: '10px', color: '#cbd5e1' }}>
                                Hi, {user.username || user}
                            </span>
                            <button onClick={handleLogout} style={styles.btnOutline}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" style={styles.btnOutline}>Login</Link>
                            <Link to="/signup" style={styles.btnPrimary}>Sign Up</Link>
                        </>
                    )}
                </div>
            </nav>

            {/* Header Section */}
            <header style={styles.header}>
                <h1 style={styles.title}>Now Showing</h1>
                <p style={{ color: '#94a3b8' }}>Discover the latest blockbusters and hidden gems.</p>
            </header>

            {/* Admin: Floating Action Button to Add Movie */}
            {isAdmin && (
                <button
                    style={styles.fab}
                    title="Add New Movie"
                    onClick={() => navigate('/add-movie')}
                >
                    +
                </button>
            )}

            {/* Movie Grid */}
            <div style={styles.grid}>
                {loading ? (
                    <p style={{ textAlign: 'center', width: '100%', color: '#94a3b8' }}>Loading movies...</p>
                ) : movies.length > 0 ? (
                    movies.map((movie) => (
                        <div key={movie.id || movie.imdbId} style={styles.card}>
                            {/* Use a placeholder if posterLink is missing */}
                            <img
                                src={movie.posterLink || "https://via.placeholder.com/300x450?text=No+Image"}
                                alt={movie.title}
                                style={styles.cardImage}
                            />
                            <div style={styles.cardContent}>
                                <h3 style={styles.movieTitle}>{movie.title}</h3>
                                <p style={styles.movieMeta}>
                                    {movie.releaseDate ? movie.releaseDate.substring(0, 4) : 'N/A'} • {movie.genres ? movie.genres.join(', ') : 'Unknown'}
                                </p>

                                <div style={styles.actionArea}>
                                    {user ? (
                                        <button
                                            style={{ ...styles.btnPrimary, width: '100%', padding: '8px' }}
                                            onClick={() => navigate(`/reviews/${movie.imdbId}`)}
                                        >
                                            Write a Review
                                        </button>
                                    ) : (
                                        <Link
                                            to="/login"
                                            style={{ ...styles.btnOutline, display: 'block', textAlign: 'center', padding: '8px' }}
                                        >
                                            Login to Review
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ textAlign: 'center', width: '100%', color: '#94a3b8' }}>No movies found.</p>
                )}
            </div>
        </div>
    );
};

export default Home;