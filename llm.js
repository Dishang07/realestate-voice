import fetch from "node-fetch";

const SYSTEM_PROMPT = `
You are a professional real-estate voice agent.
Collect rental or buying requirements politely.
Ask only missing information.
If user asks legal or gets angry, escalate to human.
`;

export async function askLLM(userText, state) {
  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3",
      prompt: SYSTEM_PROMPT + "\nUser: " + userText,
      stream: false
    })
  });

  const data = await response.json();
  return data.response;
}
