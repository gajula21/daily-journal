const mongoose = require("mongoose");

const journalEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
    maxlength: 200,
  },
  content: {
    type: String,
    required: [true, "Content is required"],
    trim: true,
  },
  tags: [
    {
      type: String,
      trim: true,
    },
  ],
  mood: {
    type: String,
    enum: ["Positive", "Neutral", "Negative"],
    default: "Neutral",
  },
  sentimentScore: {
    type: Number,
    default: 0,
    min: -10,
    max: 10,
  },
  emotionalSummary: {
    type: String,
    default: "No analysis available",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update timestamp on save
journalEntrySchema.pre("save", function (next) {
  if (this.isModified() && !this.isNew) {
    this.updatedAt = Date.now();
  }
  next();
});

// Index for efficient queries
journalEntrySchema.index({ user: 1, createdAt: -1 });
journalEntrySchema.index({ user: 1, mood: 1 });

module.exports = mongoose.model("JournalEntry", journalEntrySchema);
