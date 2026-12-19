const Complaint = require("../models/Complaint");

const assignDepartment = (category) => {
    const departmentMap = {
        "Water Supply": "Water Supply Department",
        "Electricity": "Electricity Department",
        "Road Damage": "Public Works Department",
        "Garbage": "Sanitation Department",
        "Streetlights": "Electrical Maintenance",
        "Other": "General Administration"
    };

    return departmentMap[category] || "General Administration";
};

// REGISTER COMPLAINT
const registerComplaint = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            location,
            priority
        } = req.body;

        if (!title || !description || !category || !location) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const department = assignDepartment(category);

        const complaint = await Complaint.create({
            user: req.user.id,
            title,
            description,
            category,
            department,
            location,
            priority: priority || "Medium",
            status: "Pending",
            statusHistory: [{
                status: "Pending",
                remarks: "Complaint registered",
                updatedAt: new Date()
            }]
        });

        res.status(201).json({
            message: "Complaint registered successfully",
            complaint
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET MY COMPLAINTS
const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// TRACK COMPLAINT
const trackComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findOne({
            complaintId: req.params.complaintId,
            user: req.user.id
        }).populate("user", "name email phone");

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        res.status(200).json({
            complaint
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET DEPARTMENT COMPLAINTS
const getDepartmentComplaints = async (req, res) => {
    try {
        console.log("Logged-in department user:", req.user);
        const filter = req.user.role === "admin"
            ? {}
            : { department: req.user.department };

        const complaints = await Complaint.find(filter)
            .populate("user", "name email phone")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE COMPLAINT STATUS
const updateComplaintStatus = async (req, res) => {
    try {
        const { status, remarks } = req.body;

        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Resolved",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid complaint status"
            });
        }

        const complaint = await Complaint.findOne({
            complaintId: req.params.complaintId
        });

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            complaint.department !== req.user.department
        ) {
            return res.status(403).json({
                message: "You cannot update complaints assigned to another department"
            });
        }

        complaint.status = status;
        complaint.remarks = remarks || "";

        complaint.statusHistory.push({
            status: status,
            remarks: remarks || "Status updated",
            updatedAt: new Date()
        });

        await complaint.save();

        res.status(200).json({
            message: "Complaint status updated successfully",
            complaint
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    registerComplaint,
    getMyComplaints,
    trackComplaint,
    getDepartmentComplaints,
    updateComplaintStatus
};