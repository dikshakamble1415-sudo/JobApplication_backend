const Job = require("../models/job");
const Application = require("../models/application")

const createJob = async (req, res) => {
    try {
        const { title, description, location } = req.body;

        const job = await Job.create({ title, description, location, createdBy: req.user.id });

        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};





// Delete a job (admin only)
 const deleteJob = async (req, res) => {
  try {
    // Only admin can delete
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    await job.deleteOne(); // Delete the job
    res.status(200).json({ message: "Job deleted successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
};


module.exports = { createJob, getJobs, deleteJob };