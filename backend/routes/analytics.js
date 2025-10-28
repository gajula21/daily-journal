const express = require("express");
const JournalEntry = require("../models/JournalEntry");
const auth = require("../middleware/auth");
const router = express.Router();

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard statistics
// @access  Private
router.get("/dashboard", auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Total entries
    const totalEntries = await JournalEntry.countDocuments({ user: userId });

    // This week's entries
    const thisWeekEntries = await JournalEntry.countDocuments({
      user: userId,
      createdAt: { $gte: oneWeekAgo },
    });

    // Mood distribution
    const moodDistribution = await JournalEntry.aggregate([
      { $match: { user: userId } },
      { $group: { _id: "$mood", count: { $sum: 1 } } },
    ]);

    // Average sentiment score
    const avgSentiment = await JournalEntry.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, avg: { $avg: "$sentimentScore" } } },
    ]);

    // Dominant mood
    const dominantMood = moodDistribution.reduce(
      (prev, current) => (prev.count > current.count ? prev : current),
      { _id: "Neutral", count: 0 }
    );

    // 30-day trend data
    const thirtyDayEntries = await JournalEntry.find({
      user: userId,
      createdAt: { $gte: thirtyDaysAgo },
    }).sort({ createdAt: 1 });

    const trendData = thirtyDayEntries.map((entry) => ({
      date: entry.createdAt.toISOString().split("T")[0],
      sentimentScore: entry.sentimentScore,
      mood: entry.mood,
    }));

    res.json({
      totalEntries,
      thisWeekEntries,
      moodDistribution: moodDistribution.reduce(
        (acc, item) => {
          acc[item._id] = item.count;
          return acc;
        },
        { Positive: 0, Neutral: 0, Negative: 0 }
      ),
      avgSentiment: avgSentiment[0]?.avg || 0,
      dominantMood: dominantMood._id,
      trendData,
    });
  } catch (error) {
    console.error("Analytics error:", error);
    res.status(500).json({ message: "Error fetching analytics" });
  }
});

// @route   GET /api/analytics/insights
// @desc    Get insights based on date range
// @access  Private
router.get("/insights", auth, async (req, res) => {
  try {
    const { period = "month" } = req.query;
    const now = new Date();
    let startDate;

    switch (period) {
      case "week":
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "year":
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    const entries = await JournalEntry.find({
      user: req.user._id,
      createdAt: { $gte: startDate },
    });

    const moodCount = { Positive: 0, Neutral: 0, Negative: 0 };
    let totalScore = 0;
    let positiveDays = 0;

    entries.forEach((entry) => {
      moodCount[entry.mood]++;
      totalScore += entry.sentimentScore;
      if (entry.sentimentScore > 3) positiveDays++;
    });

    const avgScore = entries.length > 0 ? totalScore / entries.length : 0;
    const positivityRate =
      entries.length > 0 ? (positiveDays / entries.length) * 100 : 0;

    res.json({
      period,
      totalEntries: entries.length,
      moodCount,
      avgSentimentScore: parseFloat(avgScore.toFixed(2)),
      positivityRate: parseFloat(positivityRate.toFixed(2)),
      insights: generateInsights(moodCount, avgScore, positivityRate),
    });
  } catch (error) {
    console.error("Insights error:", error);
    res.status(500).json({ message: "Error fetching insights" });
  }
});

function generateInsights(moodCount, avgScore, positivityRate) {
  const insights = [];

  if (positivityRate > 60) {
    insights.push(
      `Great job! You've been mostly positive (${positivityRate}%) this period.`
    );
  } else if (positivityRate < 40) {
    insights.push(
      `You might want to focus on self-care. Your positivity rate is ${positivityRate}%.`
    );
  } else {
    insights.push(
      `You have a balanced mood pattern (${positivityRate}% positive).`
    );
  }

  const total = moodCount.Positive + moodCount.Neutral + moodCount.Negative;
  const dominantMood = Object.entries(moodCount).reduce((a, b) =>
    a[1] > b[1] ? a : b
  )[0];

  insights.push(`Your dominant mood is ${dominantMood}.`);
  insights.push(`Average sentiment score: ${avgScore.toFixed(2)}/10.`);

  return insights;
}

module.exports = router;
