import { speechToText } from "./stt.js";
import { askLLM } from "./llm.js";
import { speak } from "./tts.js";
import { callState } from "./callState.js";
import { generateSummary } from "./summary.js";

async function handleCall(audioFile) {
  console.log("🎤 Listening...");
  const userText = await speechToText(audioFile);
  console.log("User:", userText);

  if (userText.includes("legal") || userText.includes("complaint")) {
    callState.handoff_required = true;
    callState.handoff_reason = "Legal / complaint request";
  }

  const reply = await askLLM(userText, callState);
  console.log("Agent:", reply);

  await speak(reply);
}

handleCall("input.wav");

// On call end
process.on("SIGINT", () => {
  console.log("📄 Call Summary:");
  console.log(JSON.stringify(generateSummary(callState), null, 2));
  process.exit();
});
