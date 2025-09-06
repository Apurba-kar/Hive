import getResFromGemini from "../services/getResFromGemini.js";

export default async function getUserAnswerFromGemini(userQuestion, context) {
  let newContext = "";
  context.map((item) => {
    newContext = newContext + " \n" + item.text;
  });

  const prompt = `SYSTEM PROMPT:
You are an AI assistant that answers user questions based strictly on the provided context from Google Docs. 
If the answer cannot be found in the context, say: 
"I couldn’t find relevant information in the connected Google Docs."

Always be clear, concise, and structured.

USER PROMPT:
User Question: ${userQuestion}

Context from Google Docs:
${newContext}

Answer the user question using only the context above.`;
  const res = await getResFromGemini(prompt);
  return res;
}
