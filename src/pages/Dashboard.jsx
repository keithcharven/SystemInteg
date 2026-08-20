import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div className="card-container">
            <h2>Dashboard</h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>
                Welcome! You have successfully logged in.
            </p>
            <button onClick={() => navigate('/login')} className="primary-btn" style={{ backgroundColor: '#6c757d' }}>
                Logout
            </button>
        </div>
    );
}