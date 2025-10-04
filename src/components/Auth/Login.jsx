import React, { useState, useContext } from 'react';
import API from '../../axios';
import { useNavigate, Link } from 'react-router-dom';
import AppContext from '../../Context/Context';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { refreshData, setUser } = useContext(AppContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            console.log('Login Request Payload:', { email, password });
            const response = await API.post('/auth/login', {
                email,
                password,
            });
            
            const { token, user } = response.data;
            
            // ✅ Store as 'token' (consistent naming)
            localStorage.setItem('token', token);
            
            // Update user in context
            if (setUser) {
                setUser(user);
            }
            
            console.log('Login successful, token:', token);
            
            // Refresh data before navigating
            if (refreshData) {
                await refreshData();
            }
            
            navigate('/');
            
        } catch (err) {
            console.error('Login error:', err.response ? err.response.data : err.message);
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Login</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="emailInput">Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            id="emailInput"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group password-group">
                        <label htmlFor="passwordInput">Password</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                id="passwordInput"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
                                <i className={showPassword ? "bi bi-eye-slash-fill" : "bi bi-eye-fill"}></i>
                            </span>
                        </div>
                    </div>
                    <button type="submit" className="auth-button">Login</button>
                </form>
                <p className="auth-link-text">
                    Don't have an account? <Link to="/register">Register here</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;