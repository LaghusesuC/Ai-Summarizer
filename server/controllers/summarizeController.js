import { generateSummary } from "../utils/aiClient.js";

export const summarizeText = async (req, res) => {
  const { text, style } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  let prompt = "";

  if (style === "bullet") {
    prompt = `
Summarize the following text into 5–7 short bullet points.

Rules:
- One sentence per bullet
- Simple language
- Focus only on key ideas
- Avoid repetition

Text:
${text}
`;
  } 
  else if (style === "simple") {
    prompt = `
Rewrite the following text so a 12-year-old can understand it.

Rules:
- Very simple English
- Short sentences (max 12 words)
- No technical words
- 4–5 sentences only

Text:
${text}
`;
  } 
  else if (style === "executive") {
    prompt = `
Create a professional executive summary of the following text.

Rules:
- Formal tone
- High-level overview
- Focus on insights, not details
- 1 short paragraph

Text:
${text}
`;
  }
  else if (style === "tamil") {
    prompt = `
Translate the following English text into clear and simple Tamil.

Rules:
- Use modern spoken Tamil
- No English words
- Keep meaning accurate
- Do NOT summarize, translate fully
- Short and clear sentences

Text:
${text}
`;
  }
  else {
    return res.status(400).json({ error: "Invalid summary style" });
  }

  try {
    const summary = await generateSummary(prompt);
    res.json({ summary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Summarization failed" });
  }
};
