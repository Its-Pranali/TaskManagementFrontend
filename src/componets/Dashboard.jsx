
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Main from './layout/Main';

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!storedUser || !token) {
            navigate('/');
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) return null;

    return (
        <Main>
            <div className="row justify-content-center">
                <div className="col-md-10">
                    <div className="card shadow-lg border-0" style={{ background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)', color: 'white', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div className="card-body p-5">
                            <h2 className="mb-4" style={{ fontWeight: 700, letterSpacing: '-0.5px' }}>Welcome back, {user.first_name}! 👋</h2>
                            <p className="lead" style={{ color: '#94a3b8' }}>Here's what's happening with your projects today.</p>
                            <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '30px 0' }} />
                            <div className="mt-4">
                                <h5 className="mb-4" style={{ fontSize: '18px', fontWeight: 600 }}>Your Profile Overview</h5>
                                <div className="row g-4">
                                    <div className="col-sm-6">
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Email Address</p>
                                            <p style={{ fontWeight: 500 }}>{user.email}</p>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Phone Number</p>
                                            <p style={{ fontWeight: 500 }}>{user.mobile || 'Not provided'}</p>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>User Role</p>
                                            <span className="badge" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', padding: '8px 12px' }}>{user.role}</span>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Member Since</p>
                                            <p style={{ fontWeight: 500 }}>{new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5 d-flex gap-3">
                                <button className="btn btn-primary px-4 py-2" style={{ borderRadius: '12px', background: '#6366f1', border: 'none', fontWeight: 600 }}>Edit Profile</button>
                                <button onClick={handleLogout} className="btn btn-outline-danger px-4 py-2" style={{ borderRadius: '12px', fontWeight: 600 }}>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Main>
    );
}

export default Dashboard;
