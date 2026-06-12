const express = require("express");
const router = express.Router();

const Complaint = require("../models/Complaint");

// Save Complaint
router.post("/", async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const complaint = new Complaint(req.body);

    await complaint.save();

    console.log("Saved:", complaint);

    res.status(201).json({
      success: true,
      message: "Complaint Saved Successfully",
      complaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get All Complaints
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find();

    res.json(complaints);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});
// Update Complaint Status
router.put("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      { new: true }
    );

    res.json(complaint);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;