import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div>
            <h2>Welcome to your Dashboard!</h2>
            <p>You have successfully logged in.</p>
            <button onClick={() => navigate('/login')}>Logout</button>
        </div>
    );
}