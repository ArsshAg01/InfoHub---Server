import express from "express";
import cors from "cors";
import OpenAI from "openai";
const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
const SYSTEM_PROMPT =
  "You are InfoHub, a helpful, clear and friendly general-purpose AI assistant.";
app.get("/", (req, res) => {
  res.json({
    name: "InfoHub",
    status: "online"
  });
});
app.post("/chat", async (req, res) => {
  try {
    const messages = Array.isArray(req.body.messages)
      ? req.body.messages
      : [];
    const input = messages.map((message) => ({
      role: message.isUser ? "user" : "assistant",
      content: String(message.text || "")
    }));
    const response = await client.responses.create({
      model: "gpt-5.6",
      instructions: SYSTEM_PROMPT,
      input
    });
    res.json({
      answer: response.output_text || "I couldn't generate a response."
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "InfoHub could not process the request."
    });
  }
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`InfoHub server running on port ${port}`);
});
