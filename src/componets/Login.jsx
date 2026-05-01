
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
            console.error("Login Error Details:", {
                message: error.message,
                status: error.response?.status,
                data: error.response?.data
            });
            
            if (error.response && error.response.data.errors) {
                setErrors(error.response.data.errors);
            } else if (error.response && error.response.data.message) {
                setErrors({ general: error.response.data.message });
            } else {
                setErrors({ general: "Unable to connect to the server. Please ensure the backend is running on port 8000." });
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

                    {/* <button type="submit" className="btn btn-login w-100">
                        Login
                    </button> */}

                    <div className="cons_w_wrapper">
                        <button type="submit" className="tmp-btn w-100 text-decoration-none temp-btn hover-icon-reverse btn-border tmp-modern-button radius-round download-icon"
                            style={{ border: 'none', background: 'transparent', padding: 0 }}>
                            <span className="icon-reverse-wrapper">
                                <span className="btn-text">Login</span>
                                <span className="btn-hack"></span>
                                <img decoding="async"
                                    src="/assets/images/btn-bg-2.svg" alt=""
                                    className="btn-bg" />
                                <img decoding="async"
                                    src="/assets/images/btn-img.svg" alt=""
                                    className="btn-bg-hover" />
                                <span className="btn-icon">
                                    <i>
                                        <svg className="fn__svg fn__svg_arrow-right " width="800px" height="800px" viewBox="0 0 24 24"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M13.4697 5.46967C13.7626 5.17678 14.2374 5.17678 14.5303 5.46967L20.5303 11.4697C20.8232 11.7626 20.8232 12.2374 20.5303 12.5303L14.5303 18.5303C14.2374 18.8232 13.7626 18.8232 13.4697 18.5303C13.1768 18.2374 13.1768 17.7626 13.4697 17.4697L18.1893 12.75H4C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H18.1893L13.4697 6.53033C13.1768 6.23744 13.1768 5.76256 13.4697 5.46967Z">
                                            </path>
                                        </svg>
                                    </i>
                                </span>
                                <span className="btn-icon">
                                    <i>
                                        <svg className="fn__svg fn__svg_arrow-right " width="800px" height="800px" viewBox="0 0 24 24"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M13.4697 5.46967C13.7626 5.17678 14.2374 5.17678 14.5303 5.46967L20.5303 11.4697C20.8232 11.7626 20.8232 12.2374 20.5303 12.5303L14.5303 18.5303C14.2374 18.8232 13.7626 18.8232 13.4697 18.5303C13.1768 18.2374 13.1768 17.7626 13.4697 17.4697L18.1893 12.75H4C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H18.1893L13.4697 6.53033C13.1768 6.23744 13.1768 5.76256 13.4697 5.46967Z">
                                            </path>
                                        </svg>
                                    </i>
                                </span>
                            </span>
                        </button>
                    </div>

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

