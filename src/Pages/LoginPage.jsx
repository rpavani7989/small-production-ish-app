import { useState } from 'react';
import { api } from '../utils/api';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const Navigate = useNavigate();

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        try {
            const { token } = await api('/users/login', { method: 'POST', body: { email, password } });
            localStorage.setItem('token', token);
            Navigate('/dashboard');
        } catch (e) {
            setError(e.message);
        }
    }

    return (
        <div className="container mt-5">
            <div className='mx-lg-5 px-lg-5'>
                <h1 className="mb-4">Login</h1>
            <form onSubmit={onSubmit} className="card p-4">
                <div className="mb-3">
                    <label htmlFor='email'>Email :</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor='password'>Password :</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>
                {error && <div className="text-danger mb-3">{error}</div>}
                <button type="submit" className="btn btn-primary w-100 fw-bold">
                    Login
                </button>
            </form>
            <p className="mt-3 text-center">
                Or <Link to="/register">Register</Link>
            </p>
            </div>
        </div>

    );
}

export default LoginPage;