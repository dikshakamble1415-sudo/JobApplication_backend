const mongoose = require("mongoose")

const ApplicationSchema = new mongoose.Schema({
     userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', },
     jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'job', required: true },
     appliedAt: { type: Date, default: Date.now }

})

ApplicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model("application", ApplicationSchema);