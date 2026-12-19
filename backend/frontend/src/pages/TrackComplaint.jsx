
import React, { useState } from "react";
import { apiRequest } from "../api";
import { Link } from "react-router-dom";

function TrackComplaint() {
    const [id, setId] = useState("");
    const [complaint, setComplaint] = useState(null);
    const [error, setError] = useState("");

    const track = async (e) => {
        e.preventDefault();

        setComplaint(null);
        setError("");

        try {
            const data = await apiRequest(
                `/complaints/track/${id}`
            );

            setComplaint(data.complaint || data);

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Track Complaint</h1>
                <p>Enter your complaint ID to check its status.</p>

                <form onSubmit={track}>
                    <label>Complaint ID</label>

                    <input
                        value={id}
                        onChange={e => setId(e.target.value)}
                        placeholder="Example: CMP123456"
                        required
                    />

                    <button type="submit">Track Now</button>
                </form>

                {error && <p className="error-message">{error}</p>}

                {complaint && (
                    <div className="tracking-result">
                        <h3>{complaint.title}</h3>
                        <p><b>ID:</b> {complaint.complaintId}</p>
                        <p><b>Category:</b> {complaint.category}</p>
                        <p><b>Department:</b> {complaint.department}</p>
                        <p><b>Status:</b> {complaint.status}</p>
                        <p><b>Remarks:</b> {complaint.remarks || "No remarks yet"}</p>

                        <h3>Status History</h3>

                        {(complaint.statusHistory || []).map((item, index) => (
                            <p key={index}>
                                {item.status} — {item.remarks}
                            </p>
                        ))}
                    </div>
                )}

                <Link to="/">← Back to Home</Link>
            </div>
        </div>
    );
}

export default TrackComplaint;