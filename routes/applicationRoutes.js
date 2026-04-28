const express = require("express");
const router = express.Router();

const { applyJob, getApplicants, getUserApplications } = require("../controllers/applicationController");
const { auth, isAdmin, isUser } = require("../middlewares/authMiddleware")


router.post("/apply/:jobId", auth, applyJob);


router.get("/applicants/:jobId", auth, isAdmin, getApplicants);

router.get("/getuserapplicants", auth, isUser, getUserApplications);

module.exports = router;