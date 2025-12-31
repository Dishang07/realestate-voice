import express from "express";
import multer from "multer";
import fs from "fs";

import { speechToText } from "./stt.js";
import { askLLM } from "./llm.js";
import { speak } from "./tts.js";
import { callState } from "./callState.js";

const app = express();
const upload = multer({ dest: "uploads/" });

app.use(express.static("public"));

app.post("/api/chat", upload.single("audio"), async (req, res) => {
  try {
    const audioPath = req.file.path + ".wav";
    fs.renameSync(req.file.path, audioPath);

    // STT
    const userText = await speechToText(audioPath);
    console.log("User:", userText);

    // Escalation check
    if (userText.match(/legal|complaint|angry/i)) {
      callState.handoff_required = true;
      callState.handoff_reason = "Legal / complaint request";
    }

    // LLM
    const reply = await askLLM(userText, callState);
    console.log("Agent:", reply);

    // TTS
    const responseAudio = await speak(reply);
    res.sendFile(responseAudio);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Processing failed" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
