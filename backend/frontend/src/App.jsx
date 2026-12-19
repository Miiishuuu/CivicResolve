import './App.css';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import DepartmentDashboard from './pages/DepartmentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TrackComplaint from './pages/TrackComplaint';

function Home() {
    return (
        <div className="app">
            <nav className="navbar">
                <div className="logo">CivicResolve</div>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <a href="#services">Services</a>
                </div>

                <div className="nav-buttons">
                    <Link to="/login">
                        <button className="login-btn">Login</button>
                    </Link>

                    <Link to="/register">
                        <button className="register-btn">Register</button>
                    </Link>
                </div>
            </nav>

            <section className="hero" id="home">
                <div className="hero-content">
                    <p className="tagline">YOUR VOICE. OUR RESPONSIBILITY.</p>

                    <h1>
                        Making Every
                        <span> Complaint Count.</span>
                    </h1>

                    <p className="description">
                        A smarter way to report civic issues, track complaints
                        and connect with the departments responsible for
                        making our communities better.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register">
                            <button className="primary-btn">
                                Register a Complaint →
                            </button>
                        </Link>

                        <Link to="/track">
                            <button className="secondary-btn">
                                Track Complaint
                            </button>
                        </Link>
                    </div>
                </div>

                <div className="hero-card">
                    <div className="card-icon">🏙️</div>
                    <h2>A Better City Starts With You.</h2>
                    <p>Report issues. Track progress. Make a difference.</p>
                </div>
            </section>

            <section className="services" id="services">
                <h2>How Can We Help You?</h2>

                <div className="service-grid">
                    <div className="service-card">
                        <span>📝</span>
                        <h3>Register Complaint</h3>
                        <p>Report civic problems in your locality.</p>
                    </div>

                    <div className="service-card">
                        <span>🔍</span>
                        <h3>Track Complaint</h3>
                        <p>Monitor the progress of your complaints.</p>
                    </div>

                    <div className="service-card">
                        <span>🏢</span>
                        <h3>Department Support</h3>
                        <p>Connect complaints with the right department.</p>
                    </div>
                </div>
            </section>

            <footer>
                © 2026 CivicResolve | Smart Complaint Resolution Portal
            </footer>
        </div>
    );
}

function ProtectedRoute({ children, role }) {
    const token = localStorage.getItem("token");

    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("user"));
    } catch {
        user = null;
    }

    if (!token) return <Navigate to="/login" />;

    if (role && user?.role !== role) {
        return <Navigate to="/login" />;
    }

    return children;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/track" element={<TrackComplaint />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute role="user">
                            <UserDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/department"
                    element={
                        <ProtectedRoute role="department">
                            <DepartmentDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;