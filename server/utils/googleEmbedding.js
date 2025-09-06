import dotenv from "dotenv";
dotenv.config();

const GEMINI_KEY = process.env.GEMINI_API_KEY;

export default async function getEmbeddingFromGemini(
  text = "Hiii",
  dimensions = 768
) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${GEMINI_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "models/gemini-embedding-001",
        content: {
          parts: [{ text }],
        },
        // optional: request smaller dimension (supports 768, 1536, 3072)
        outputDimensionality: dimensions,
      }),
    }
  );

  const data = await res.json();
  //   console.log("data", data);
  console.log("one");

  if (data?.embedding?.values) {
    return data.embedding.values; // array of numbers
  } else {
    throw new Error(`Gemini Embedding API error: ${JSON.stringify(data)}`);
  }
}
