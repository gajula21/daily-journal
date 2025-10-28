const express = require("express");
const JournalEntry = require("../models/JournalEntry");
const { analyzeSentiment } = require("../services/sentimentAnalysis");
const auth = require("../middleware/auth");
const router = express.Router();

// @route   GET /api/journal
// @desc    Get all journal entries for authenticated user
// @access  Private
router.get("/", auth, async (req, res) => {
  try {
    const { mood, startDate, endDate, page = 1, limit = 10 } = req.query;

    // Build query
    const query = { user: req.user._id };

    if (mood) {
      query.mood = mood;
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const entries = await JournalEntry.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await JournalEntry.countDocuments(query);

    res.json({
      entries,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get entries error:", error);
    res.status(500).json({ message: "Error fetching journal entries" });
  }
});

// @route   GET /api/journal/:id
// @desc    Get single journal entry
// @access  Private
router.get("/:id", auth, async (req, res) => {
  try {
    const entry = await JournalEntry.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!entry) {
      return res.status(404).json({ message: "Journal entry not found" });
    }

    res.json(entry);
  } catch (error) {
    console.error("Get entry error:", error);
    res.status(500).json({ message: "Error fetching journal entry" });
  }
});

// @route   POST /api/journal
// @desc    Create new journal entry with AI sentiment analysis
// @access  Private
router.post("/", auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    // Analyze sentiment using Gemini AI
    const sentiment = await analyzeSentiment(content);

    const entry = new JournalEntry({
      user: req.user._id,
      title,
      content,
      tags: tags || [],
      mood: sentiment.mood,
      sentimentScore: sentiment.sentimentScore,
      emotionalSummary: sentiment.emotionalSummary,
    });

    await entry.save();
    res.status(201).json(entry);
  } catch (error) {
    console.error("Create entry error:", error);
    res.status(500).json({ message: "Error creating journal entry" });
  }
});

// @route   PUT /api/journal/:id
// @desc    Update journal entry (re-analyzes sentiment)
// @access  Private
router.put("/:id", auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    let entry = await JournalEntry.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!entry) {
      return res.status(404).json({ message: "Journal entry not found" });
    }

    // Update fields
    if (title) entry.title = title;
    if (content) entry.content = content;
    if (tags) entry.tags = tags;

    // Re-analyze sentiment if content changed
    if (content && content !== entry.content) {
      const sentiment = await analyzeSentiment(content);
      entry.mood = sentiment.mood;
      entry.sentimentScore = sentiment.sentimentScore;
      entry.emotionalSummary = sentiment.emotionalSummary;
    }

    entry.updatedAt = Date.now();
    await entry.save();

    res.json(entry);
  } catch (error) {
    console.error("Update entry error:", error);
    res.status(500).json({ message: "Error updating journal entry" });
  }
});

// @route   DELETE /api/journal/:id
// @desc    Delete journal entry
// @access  Private
router.delete("/:id", auth, async (req, res) => {
  try {
    const entry = await JournalEntry.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!entry) {
      return res.status(404).json({ message: "Journal entry not found" });
    }

    res.json({ message: "Journal entry deleted successfully" });
  } catch (error) {
    console.error("Delete entry error:", error);
    res.status(500).json({ message: "Error deleting journal entry" });
  }
});

module.exports = router;
