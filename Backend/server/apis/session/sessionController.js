const Session = require("./sessionModel");

// Create Session
exports.createSession = async (req, res) => {
  try {
    const { sessionId, subject, date, time, day, classroom } = req.body;

    if (!sessionId || !subject || !date || !time || !day) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newSession = new Session({ sessionId, subject, date, time, day, classroom });
    await newSession.save();

    res.status(201).json({ message: "Session created successfully", session: newSession });
  } catch (err) {
    console.error("Error creating session:", err);

    if (err.code === 11000) {
      return res.status(400).json({ error: "Session ID already exists" });
    }

    res.status(500).json({ error: "Failed to create session", details: err.message });
  }
};

// Get All Sessions (optional)
exports.getAllSessions = async (req, res) => {
  try {
    const sessions = await Session.find();
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch sessions" });
  }
};
