import { exec } from "child_process";
import fs from "fs";
import path from "path";

export function speak(text) {
  return new Promise((resolve, reject) => {
    const cwd = process.cwd();

    const textFile = path.join(cwd, "tts_input.txt");
    const outputFile = path.join(cwd, "response.wav");

    // Write text safely to file
    fs.writeFileSync(textFile, text, "utf-8");

    const command = `piper --model en_US-lessac-medium.onnx --output_file "${outputFile}" < "${textFile}"`;

    exec(command, (error) => {
      if (error) {
        reject("Piper failed: " + error.message);
        return;
      }

      if (!fs.existsSync(outputFile)) {
        reject("response.wav was not created");
        return;
      }

      resolve(outputFile);
    });
  });
}
