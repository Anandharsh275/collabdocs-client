import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { loginUser } from '../api/authApi';
import {useNavigate} from 'react-router-dom'
function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const data = await loginUser({
                email,
                password
            });
            login(data);
            alert('Login successful!');
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    }
    return (
        <div>
            <h2>CollabDocs login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        placeholder='password'
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Login</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}  
        </div>
    )
}
export default Login;