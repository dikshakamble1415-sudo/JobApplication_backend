const mongoose = require("mongoose")

const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }
})

module.exports = mongoose.model("job", JobSchema);