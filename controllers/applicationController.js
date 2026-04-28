const Application = require("../models/application");
const mongoose = require("mongoose")

const applyJob = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;
    const jobId = req.params.jobId;

    if (role !== "user") {
      return res.status(403).json({ message: "Access denied. Only users can apply." });
    }


    const alreadyApplied = await Application.findOne({ userId, jobId });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied to this job" });
    }

    const application = await Application.create({
      userId,
      jobId,
    });

    await application.save();

    res.status(201).json({ message: "Applied successfully", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



const getApplicants = async (req, res) => {
  try {
    const user = req.user;
    const jobId = req.params.jobId;

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const applicants = await Application.find({ jobId })
      .populate("userId", "name email")
      .populate("jobId", "title");

    res.json(applicants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const getUserApplications = async (req, res) => {
  try {
    const user = req.user;

    if (!user || user.role !== "user") {
      return res.status(403).json({ message: "Access denied. Users only." });
    }

    const applications = await Application.find({ userId: user.id }) // use user.id
      .populate("jobId", "title company location description");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { applyJob, getApplicants, getUserApplications };