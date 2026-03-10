const Groq = require("groq-sdk");
const { env } = require("../../config/env");
const { BadGatewayError, PayloadTooLargeError } = require("../../utils/errors");

const MODEL = "llama-3.1-8b-instant";
const MAX_TEXT_LENGTH = 10000;
const MAX_SUMMARY_WORDS = 120;

function trimSummary(summary) {
  const words = summary.split(/\s+/);
  if (words.length <= MAX_SUMMARY_WORDS) return summary;
  return words.slice(0, MAX_SUMMARY_WORDS).join(" ") + "...";
}

async function summarize(req, res, next) {
  try {
    const { text } = req.body;

    if (text.length > MAX_TEXT_LENGTH) {
      throw new PayloadTooLargeError(
        `Text is too large (max ${MAX_TEXT_LENGTH} characters)`
      );
    }

    const groq = new Groq({
      apiKey: env.LLM_API,
    });

    const response = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: "system",
          content:
            "Summarize the text into 3–6 bullet points under 120 words.",
        },
        {
          role: "user",
          content: text,
        },
      ],
    });

    let summary = response.choices[0].message.content;

    summary = trimSummary(summary);

    res.json({
      summary,
      model: MODEL,
    });
  } catch (error) {
    console.error("LLM error:", error);
    next(new BadGatewayError("Failed to generate summary"));
  }
}

module.exports = { summarize };