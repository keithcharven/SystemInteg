import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError('Username and password are required.');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8080/api/login', {
                username,
                password
            });
            if (response.status === 200) {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data || 'Invalid login credentials');
        }
    };

    return (
        <div className="card-container">
            <h2>Login</h2>
            {error && <div className="error-text">{error}</div>}
            
            <form onSubmit={handleLogin} className="form-group">
                <input 
                    type="text" 
                    placeholder="Username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />
                <button type="submit" className="primary-btn">Sign In</button>
            </form>
            
            <div className="footer-text">
                Need an account? <Link to="/register">Register here</Link>
            </div>
        </div>
    );
}