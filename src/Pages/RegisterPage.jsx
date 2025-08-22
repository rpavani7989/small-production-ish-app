import { useState } from 'react';
import { api } from '../utils/api';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const Navigate = useNavigate();

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        try {
            const { token } = await api('/users/register', { method: 'POST', body: { email, password, name } });
            localStorage.setItem('token', token);
            Navigate('/dashboard');
        } catch (e) {
            setError(e.message);
        }
    }

    return (
        <div className="container mt-5">
            <div className='mx-lg-5 px-lg-5'>
                <h1 className="mb-4">Register</h1>
                <form onSubmit={onSubmit} className="card p-4">
                    <div className="mb-3">
                        <label htmlFor='name'>Name :</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor='email'>Email :</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor='email'>Create Password :</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>
                    {error && <div className="text-danger mb-3">{error}</div>}
                    <button type="submit" className="btn btn-success w-100 fw-bold">
                        Create account
                    </button>
                </form>
            </div>
        </div>

    );
}

export default RegisterPage;