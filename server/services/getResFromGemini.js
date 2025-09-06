import dotenv from "dotenv";

dotenv.config();
const GEMENI_KEY = process.env.GEMINI_API_KEY;

export default async function getResFromGemini(text) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMENI_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text }],
          },
        ],
      }),
    }
  );

  const data = await res.json();
  //   console.log("Gemini API Response:", data);
  //   console.log(data.candidates[0].content.parts[0].text);

  return data.candidates[0].content.parts[0].text;
}
// getResFromGemini("Hiii");
