import React, { useContext, useState } from 'react';
import './login.css';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext.jsx';
import { login } from "../../service/AuthService.js";

const Login = () => {
    const { setAuthData } = useContext(AppContext);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        email: '',
        password: '',
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData((data) => ({ ...data, [name]: value }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await login(data);
            if (response.status === 200) {
                const token = response.data.token;
                const role = response.data.role;

                toast.success('Login successful');
                localStorage.setItem('token', token);
                localStorage.setItem('role', role);
                setAuthData(token, role);
                navigate('/dashboard');
            }
        } catch (error) {
            console.error(error);
            toast.error('Email/Password Invalid');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper d-flex align-items-center justify-content-center">
            <div className="login-card shadow-lg animate-slide-in">
                <div className="text-center mb-4">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/747/747545.png"
                        alt="avatar"
                        className="avatar-img mb-2"
                    />
                    <h2 className="fw-bold">Welcome Back</h2>
                    <p className="text-muted mb-0">Sign in to continue</p>
                </div>

                <form onSubmit={onSubmitHandler}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label text-muted">
                            Email address
                        </label>
                        <input
                            type="email"
                            className="form-control form-control-lg"
                            id="email"
                            name="email"
                            placeholder="name@example.com"
                            onChange={onChangeHandler}
                            value={data.email}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="form-label text-muted">
                            Password
                        </label>
                        <input
                            type="password"
                            className="form-control form-control-lg"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            onChange={onChangeHandler}
                            value={data.password}
                            required
                        />
                    </div>

                    <div className="d-grid mb-3">
                        <button
                            type="submit"
                            className="btn btn-dark btn-lg d-flex align-items-center justify-content-center gap-2"
                            disabled={loading}
                        >
                            {loading && (
                                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            )}
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </div>

                    <div className="text-center text-muted">
                        Don’t have an account? <a href="/users">Register</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
