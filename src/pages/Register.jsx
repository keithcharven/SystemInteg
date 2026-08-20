import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsError(false);
        
        if (!username || !password) {
            setIsError(true);
            setMessage('All fields are required.');
            return;
        }
        
        try {
            const response = await axios.post('http://localhost:8080/api/register', {
                username,
                password
            });
            setMessage(response.data);
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data || 'Registration failed');
        }
    };

    return (
        <div className="card-container">
            <h2>Create Account</h2>
            {message && (
                <div className={isError ? "error-text" : "success-text"}>
                    {message}
                </div>
            )}
            
            <form onSubmit={handleRegister} className="form-group">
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
                <button type="submit" className="primary-btn">Register</button>
            </form>
            
            <div className="footer-text">
                Already have an account? <Link to="/login">Login here</Link>
            </div>
        </div>
    );
}