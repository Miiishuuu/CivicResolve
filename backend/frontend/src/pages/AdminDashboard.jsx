import React, { useEffect, useState } from "react";
import { apiRequest, logout } from "../api";

function AdminDashboard() {
    const [complaints, setComplaints] = useState([]);

    const loadComplaints = async () => {
        try {
            const data = await apiRequest("/complaints/department");
            setComplaints(data.complaints || []);
        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        loadComplaints();
    }, []);

    const updateStatus = async (id, status) => {
        const remarks = prompt("Enter remarks:");

        if (remarks === null) return;

        try {
            await apiRequest(`/complaints/${id}/status`, {
                method: "PATCH",
                body: JSON.stringify({ status, remarks })
            });

            alert("Status updated!");
            loadComplaints();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="dashboard">
            <nav className="dashboard-nav">
                <h2>CivicResolve Admin</h2>
                <button onClick={logout}>Logout</button>
            </nav>

            <h1>Administrator Dashboard</h1>
            <p>Monitor all complaints across departments.</p>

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
                <h2>All Complaints</h2>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Complaint ID</th>
                                <th>Title</th>
                                <th>Citizen</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Update</th>
                            </tr>
                        </thead>

                        <tbody>
                            {complaints.map(c => (
                                <tr key={c._id}>
                                    <td>{c.complaintId}</td>
                                    <td>{c.title}</td>
                                    <td>{c.user?.name || "N/A"}</td>
                                    <td>{c.department}</td>
                                    <td>{c.status}</td>
                                    <td>
                                        <select
                                            value={c.status}
                                            onChange={e => updateStatus(c.complaintId, e.target.value)}
                                        >
                                            <option>Pending</option>
                                            <option>In Progress</option>
                                            <option>Resolved</option>
                                            <option>Rejected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default AdminDashboard;