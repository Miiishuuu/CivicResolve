import { useEffect, useState } from "react";
import { apiRequest, logout } from "../api";

function DepartmentDashboard() {
    const [complaints, setComplaints] = useState([]);
    const [error, setError] = useState("");

    const loadComplaints = async () => {
        try {
            const data = await apiRequest("/complaints/department");
            setComplaints(data.complaints || []);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadComplaints();
    }, []);

    const updateStatus = async (complaintId, status) => {
        const remarks = prompt("Enter remarks:");

        if (remarks === null) {
            loadComplaints();
            return;
        }

        try {
            await apiRequest(`/complaints/${complaintId}/status`, {
                method: "PATCH",
                body: JSON.stringify({ status, remarks })
            });

            loadComplaints();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="dashboard-container">

            <header className="dashboard-header">
                <h2>CivicResolve</h2>
                <button onClick={logout}>Logout</button>
            </header>

            <h1>Department Dashboard</h1>
            <p>Monitor and resolve assigned citizen complaints.</p>

            {error && <p>{error}</p>}

            <section className="dashboard-section">
                <h2>Assigned Complaints ({complaints.length})</h2>

                {complaints.length === 0 ? (
                    <p>No complaints assigned yet.</p>
                ) : (
                    complaints.map((complaint) => (
                        <div key={complaint._id} className="stat-card">
                            <h3>{complaint.title}</h3>

                            <p>{complaint.description}</p>
                            <p><b>Complaint ID:</b> {complaint.complaintId}</p>
                            <p><b>Category:</b> {complaint.category}</p>
                            <p><b>Location:</b> {complaint.location}</p>
                            <p><b>Priority:</b> {complaint.priority}</p>
                            <p><b>Current Status:</b> {complaint.status}</p>

                            <label>Update Status:</label>

                            <select
                                value={complaint.status}
                                onChange={(e) =>
                                    updateStatus(
                                        complaint.complaintId,
                                        e.target.value
                                    )
                                }
                            >
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Resolved</option>
                                <option>Rejected</option>
                            </select>
                        </div>
                    ))
                )}
            </section>
        </div>
    );
}

export default DepartmentDashboard;