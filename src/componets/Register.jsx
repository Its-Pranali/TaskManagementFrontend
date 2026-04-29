
import './Login.css'; // Reusing Login styles
import { useState } from 'react';
import { FaUser, FaEnvelope, FaKey, FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        mobile: "",
        password: "",
        password_confirmation: "",
    });

    const validator = () => {
        const newErrors = {};
        if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
        if (!formData.last_name.trim()) newErrors.last_name = "Last name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.password.trim()) newErrors.password = "Password is required";
        if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";
        if (formData.password !== formData.password_confirmation) {
            newErrors.password_confirmation = "Passwords do not match";
        }
        return newErrors;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setErrors({
            ...errors,
            [e.target.name]: ""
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
            const response = await axios.post('http://localhost:8000/api/register', formData);
            console.log("Registration successful:", response.data);
            navigate('/'); // Redirect to login
        }
        catch (error) {
            console.error("Error while registering", error);
            if (error.response && error.response.data.errors) {
                setErrors(error.response.data.errors);
            } else {
                setErrors({ general: "Registration failed. Please try again." });
            }
        }
    }

    return (
        <section className="login-section">
            <div className="login-card">
                <div className="mb-4">
                    <h2 className="login-title">Register</h2>
                    <p className="login-subtitle">Create your account</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    {errors.general && (
                        <div className="alert alert-danger mb-3">{errors.general}</div>
                    )}

                    <div className="row">
                        <div className="col-md-6">
                            <div className="input-group-custom">
                                <div className="input-wrapper">
                                    <FaUser className="input-icon-left" />
                                    <input
                                        type="text"
                                        className={`form-control form-control-custom ${errors.first_name ? 'is-invalid' : ''}`}
                                        id="first_name"
                                        name="first_name"
                                        placeholder="First Name"
                                        onChange={handleChange}
                                        value={formData.first_name}
                                    />
                                </div>
                                {errors.first_name && (
                                    <div className="text-danger-custom">{errors.first_name}</div>
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="input-group-custom">
                                <div className="input-wrapper">
                                    <FaUser className="input-icon-left" />
                                    <input
                                        type="text"
                                        className={`form-control form-control-custom ${errors.last_name ? 'is-invalid' : ''}`}
                                        id="last_name"
                                        name="last_name"
                                        placeholder="Last Name"
                                        onChange={handleChange}
                                        value={formData.last_name}
                                    />
                                </div>
                                {errors.last_name && (
                                    <div className="text-danger-custom">{errors.last_name}</div>
                                )}
                            </div>
                        </div>
                    </div>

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
                            <FaUser className="input-icon-left" />
                            <input
                                type="text"
                                className={`form-control form-control-custom ${errors.mobile ? 'is-invalid' : ''}`}
                                id="mobile"
                                name="mobile"
                                placeholder="Mobile Number"
                                onChange={handleChange}
                                value={formData.mobile}
                            />
                        </div>
                        {errors.mobile && (
                            <div className="text-danger-custom">{errors.mobile}</div>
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

                    <div className="input-group-custom">
                        <div className="input-wrapper">
                            <FaKey className="input-icon-left" />
                            <input
                                type={showPassword ? "text" : "password"}
                                className={`form-control form-control-custom ${errors.password_confirmation ? 'is-invalid' : ''}`}
                                id="password_confirmation"
                                name="password_confirmation"
                                placeholder="Confirm Password"
                                onChange={handleChange}
                                value={formData.password_confirmation}
                            />
                        </div>
                        {errors.password_confirmation && (
                            <div className="text-danger-custom">{errors.password_confirmation}</div>
                        )}
                    </div>

                    <button type="submit" className="btn btn-login w-100">
                        Register
                    </button>

                    <div className="mt-4 text-center">
                        <span className="small" style={{ color: 'rgba(255,255,255,0.5)' }}>
                            Already have an account? <a href="/" className="text-white text-decoration-none fw-bold">Login</a>
                        </span>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Register;
