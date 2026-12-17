import { useState } from 'react'
import { registerUser } from '../api/authApi.js'

function Register() {
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const data = await registerUser({
                displayName, email, password
            });
            setMessage('Registration successful! Please log in.');
        }
        catch (err) {
            setMessage(err.response?.data?.message || 'Registration failed');
        }
    }
    return (
        <div>
            <h2>CollabDocs Registration</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="displayName">Display Name:</label>
                    <input
                        type="text"
                        id="displayName"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Register</button>
            </form>

            {message && <p>{message}</p>}
            
        </div>
        
    )

}
export default Register;