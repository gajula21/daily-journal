const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

/**
 * Analyzes journal entry content for sentiment
 * @param {string} content - The journal entry content
 * @returns {Promise<Object>} - Analysis results with mood, sentimentScore, and summary
 */
async function analyzeSentiment(content) {
  try {
    if (!content || content.trim().length === 0) {
      return {
        mood: "Neutral",
        sentimentScore: 0,
        emotionalSummary: "No content to analyze",
      };
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Analyze the emotional tone of this journal entry and provide a JSON response with the following structure:
      {
        "mood": "Positive" OR "Neutral" OR "Negative",
        "sentimentScore": number between -10 (very negative) and +10 (very positive),
        "emotionalSummary": "A brief 1-2 sentence summary of the emotional state"
      }

      Journal Entry:
      "${content}"

      Respond ONLY with valid JSON, no additional text.
    `;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text().trim();

    // Try to parse JSON from response
    let analysis;
    try {
      // Remove code blocks if present
      const cleanedText = text
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      analysis = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError);
      return getDefaultAnalysis();
    }

    // Validate and adjust scores
    if (!analysis.mood) analysis.mood = "Neutral";
    if (typeof analysis.sentimentScore !== "number")
      analysis.sentimentScore = 0;
    if (analysis.sentimentScore < -10) analysis.sentimentScore = -10;
    if (analysis.sentimentScore > 10) analysis.sentimentScore = 10;
    if (!analysis.emotionalSummary)
      analysis.emotionalSummary = "Emotional analysis completed.";

    // Ensure mood is one of the valid values
    const validMoods = ["Positive", "Neutral", "Negative"];
    if (!validMoods.includes(analysis.mood)) {
      analysis.mood =
        analysis.sentimentScore > 3
          ? "Positive"
          : analysis.sentimentScore < -3
          ? "Negative"
          : "Neutral";
    }

    return analysis;
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    return getDefaultAnalysis();
  }
}

function getDefaultAnalysis() {
  return {
    mood: "Neutral",
    sentimentScore: 0,
    emotionalSummary: "Analysis unavailable at the moment.",
  };
}

module.exports = { analyzeSentiment };
