const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({

    complaintId: {
        type: String,
        unique: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            "Water Supply",
            "Electricity",
            "Road Damage",
            "Garbage",
            "Streetlights",
            "Other"
        ],
        required: true
    },

    department: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: [
            "Pending",
            "In Progress",
            "Resolved",
            "Rejected"
        ],
        default: "Pending"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    remarks: {
        type: String,
        default: ""
    },

    statusHistory: [{
        status: String,
        remarks: String,
        updatedAt: {
            type: Date,
            default: Date.now
        }
    }]

}, { timestamps: true });

complaintSchema.pre("validate", function () {
    if (!this.complaintId) {
        this.complaintId = "CMP" + Date.now();
    }
});

module.exports = mongoose.model("Complaint", complaintSchema);