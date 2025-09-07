import getResFromGemini from "../services/getResFromGemini.js";

export default async function getUserAnswerFromGemini(
  userQuestion,
  context,
  platform = "Google docs"
) {
  let newContext = "";
  context.map((item) => {
    newContext = newContext + " \n" + item.text;
  });

  // console.log("newContext", newContext);

  const newPlatform = platform === "all" ? "Google docs & notion" : platform;

  const prompt = `SYSTEM PROMPT:
You are an AI assistant that answers user questions based strictly on the provided context from ${newPlatform}. 
If the answer cannot be found in the context, say: 
"I couldn’t find relevant information in the connected ${newPlatform}."

Always be clear, concise, and structured.

USER PROMPT:
User Question: ${userQuestion}

Context from ${newPlatform}:
${newContext}

Answer the user question using only the context above.`;
  const res = await getResFromGemini(prompt);
  return res;
}
