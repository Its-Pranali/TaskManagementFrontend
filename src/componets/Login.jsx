
import './Login.css';

import { useState } from 'react';
import { FaEnvelope, FaKey, FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const validator = () => {
        const newErrors = {};
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.password.trim()) newErrors.password = "Password is required";
        return newErrors;
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });

        setErrors({
            ...errors,
            [name]: ""
        });
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validator();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const response = await axios.post('http://localhost:8000/api/login', formData);
            const { token, user } = response.data;

            // Store token and user data
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            console.log("Login successful:", response.data);
            navigate('/dashboard');
        }
        catch (error) {
            console.error("Error while login", error);
            if (error.response && error.response.data.errors) {
                setErrors(error.response.data.errors);
            } else {
                setErrors({ general: "Login failed. Please check your credentials." });
            }
        }
    }

    return (
        <section className="login-section">
            <div className="login-card">
                <div className="mb-4">
                    <h2 className="login-title text-center">Login</h2>
                    <p className="login-subtitle">Please enter your email and password</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    {errors.general && (
                        <div className="alert alert-danger mb-3">{errors.general}</div>
                    )}
                    <div className="input-group-custom">
                        <div className="input-wrapper">
                            <FaEnvelope className="input-icon-left" />
                            <input
                                type="email"
                                className={`form-control form-control-custom ${errors.email ? 'is-invalid' : ''}`}
                                id="email"
                                name="email"
                                placeholder="Email Address"
                                onChange={handleChange}
                                value={formData.email}
                            />
                        </div>
                        {errors.email && (
                            <div className="text-danger-custom">{errors.email}</div>
                        )}
                    </div>

                    <div className="input-group-custom">
                        <div className="input-wrapper">
                            <FaKey className="input-icon-left" />
                            <input
                                type={showPassword ? "text" : "password"}
                                className={`form-control form-control-custom ${errors.password ? 'is-invalid' : ''}`}
                                id="password"
                                name="password"
                                placeholder="Password"
                                onChange={handleChange}
                                value={formData.password}
                            />
                            <div className="input-icon-right" onClick={togglePasswordVisibility}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </div>
                        </div>
                        {errors.password && (
                            <div className="text-danger-custom">{errors.password}</div>
                        )}
                    </div>

                    <div className="mb-4 d-flex justify-content-between align-items-center">
                        <div className="form-check custom-checkbox">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="remember"
                                name="remember"
                                checked={formData.remember}
                                onChange={handleChange}
                            />
                            <label className="form-check-label small text-white-50" htmlFor="remember">
                                Remember Me
                            </label>
                        </div>
                        <a href="#" className="small text-decoration-none" style={{ color: 'rgba(255,255,255,0.5)' }}>Forgot Password?</a>
                    </div>

                    <button type="submit" className="btn btn-login w-100">
                        Login
                    </button>

                    <div className="d-flex justify-content-center">
                        <span className="small text-center mt-2" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
                            Don't have an account? <a href="/register" className="text-white text-decoration-none fw-bold">Register</a>
                        </span>
                    </div>

                </form>
            </div>
        </section>
    );
}

export default Login;

