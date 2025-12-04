import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

async function listModels() {
  const apiKey = process.env.GOOGLE_GEMINI_KEY;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models",
    {
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
    }
  );

  const data = await response.json();
  console.log("Available Models:\n");
  data.models.forEach(m => console.log("•", m.name));
}

listModels();
