const express = require("express");

const router = express.Router();

const {
    registerComplaint,
    getMyComplaints,
    trackComplaint,
    getDepartmentComplaints,
    updateComplaintStatus
} = require("../controllers/complaintController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

router.post("/", protect, registerComplaint);

router.get("/my", protect, getMyComplaints);

router.get("/track/:complaintId", protect, trackComplaint);

router.get(
    "/department",
    protect,
    authorizeRoles("department", "admin"),
    getDepartmentComplaints
);

router.patch(
    "/:complaintId/status",
    protect,
    authorizeRoles("department", "admin"),
    updateComplaintStatus
);

module.exports = router;