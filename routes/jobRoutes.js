const express = require("express");
const router = express.Router();

const { createJob, getJobs, deleteJob } = require("../controllers/jobController");
const { auth, isAdmin} = require("../middlewares/authMiddleware")


router.post("/createJob", auth, isAdmin, createJob);


router.get("/getJobs", auth, getJobs);

router.delete("/deleteJob/:jobId", auth, deleteJob);



module.exports = router;