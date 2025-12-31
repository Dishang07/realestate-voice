import { exec } from "child_process";
import fs from "fs";
import path from "path";

export function speechToText(audioFile) {
  return new Promise((resolve, reject) => {
    const outputDir = path.dirname(audioFile);
    const baseName = path.basename(audioFile, path.extname(audioFile));
    const outputFile = path.join(outputDir, `${baseName}.txt`);

    const command = `whisper "${audioFile}" --model small --language en --output_format txt --output_dir "${outputDir}"`;

    exec(command, (error) => {
      if (error) {
        reject("Whisper failed: " + error.message);
        return;
      }

      if (!fs.existsSync(outputFile)) {
        reject("Whisper output file not found");
        return;
      }

      const text = fs.readFileSync(outputFile, "utf-8").trim();
      resolve(text);
    });
  });
}
