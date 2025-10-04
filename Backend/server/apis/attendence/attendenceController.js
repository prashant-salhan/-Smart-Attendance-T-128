const Attendance = require("./attendenceModel");
const Session = require("../session/sessionModel");

// ✅ Mark Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { studentId, sessionId } = req.body;

    if (!studentId || !sessionId) {
      return res.status(400).json({ error: "Missing studentId or sessionId" });
    }

    // Check if session exists
    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }

    // Save attendance (unique constraint prevents duplicates)
    const attendance = new Attendance({ studentId, sessionId });
    await attendance.save();

    res.status(201).json({ message: "Attendance marked successfully", attendance });
  } catch (err) {
    if (err.code === 11000) {
      // Duplicate key error
      return res.status(200).json({ message: "Attendance already marked" });
    }
    console.error("Error marking attendance:", err);
    res.status(500).json({ error: "Failed to mark attendance" });
  }
};

// ✅ Get Attendance by Session
exports.getAttendanceBySession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const records = await Attendance.find({ sessionId });
    res.json(records);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
};
