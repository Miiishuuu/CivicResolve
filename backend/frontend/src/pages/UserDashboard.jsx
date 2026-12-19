import React, { useEffect, useState } from "react";
import { apiRequest, getUser, logout } from "../api";

function UserDashboard() {
    const user = getUser();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "Water Supply",
        location: "",
        priority: "Medium"
    });

    const loadComplaints = async () => {
        try {
            const data = await apiRequest("/complaints/my");
            setComplaints(data.complaints || []);
        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadComplaints();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await apiRequest("/complaints", {
                method: "POST",
                body: JSON.stringify(form)
            });

            alert("Complaint registered successfully!");

            setForm({
                title: "",
                description: "",
                category: "Water Supply",
                location: "",
                priority: "Medium"
            });

            loadComplaints();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="dashboard">
            <nav className="dashboard-nav">
                <h2>CivicResolve</h2>
                <span>Welcome, {user?.name || "User"}</span>
                <button onClick={logout}>Logout</button>
            </nav>

            <h1>User Dashboard</h1>
            <p>Report civic issues and monitor their progress.</p>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <h2>{complaints.length}</h2>
                    <p>Total Complaints</p>
                </div>

                <div className="stat-card">
                    <h2>{complaints.filter(c => c.status === "Pending").length}</h2>
                    <p>Pending</p>
                </div>

                <div className="stat-card">
                    <h2>{complaints.filter(c => c.status === "Resolved").length}</h2>
                    <p>Resolved</p>
                </div>
            </div>

            <section className="dashboard-section">
                <h2>Register a New Complaint</h2>

                <form className="complaint-form" onSubmit={handleSubmit}>
                    <label>Complaint Title</label>
                    <input
                        value={form.title}
                        onChange={e => setForm({ ...form, title: e.target.value })}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        value={form.description}
                        onChange={e => setForm({ ...form, description: e.target.value })}
                        required
                    />

                    <label>Category</label>
                    <select
                        value={form.category}
                        onChange={e => setForm({ ...form, category: e.target.value })}
                    >
                        <option>Water Supply</option>
                        <option>Electricity</option>
                        <option>Road Damage</option>
                        <option>Garbage</option>
                        <option>Streetlights</option>
                        <option>Other</option>
                    </select>

                    <label>Location</label>
                    <input
                        value={form.location}
                        onChange={e => setForm({ ...form, location: e.target.value })}
                        required
                    />

                    <label>Priority</label>
                    <select
                        value={form.priority}
                        onChange={e => setForm({ ...form, priority: e.target.value })}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <button type="submit">Submit Complaint</button>
                </form>
            </section>

            <section className="dashboard-section">
                <h2>My Complaints</h2>

                {loading ? <p>Loading complaints...</p> : (
                    complaints.length === 0 ? <p>No complaints registered yet.</p> : (
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Complaint ID</th>
                                        <th>Title</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Priority</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {complaints.map(c => (
                                        <tr key={c._id}>
                                            <td>{c.complaintId}</td>
                                            <td>{c.title}</td>
                                            <td>{c.category}</td>
                                            <td><span className="status">{c.status}</span></td>
                                            <td>{c.priority}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )
                )}
            </section>
        </div>
    );
}

export default UserDashboard;