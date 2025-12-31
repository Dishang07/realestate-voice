let mediaRecorder;
let audioChunks = [];

const recordBtn = document.getElementById("record");
const stopBtn = document.getElementById("stop");
const status = document.getElementById("status");
const player = document.getElementById("player");

recordBtn.onclick = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream);

  audioChunks = [];
  mediaRecorder.ondataavailable = e => audioChunks.push(e.data);

  mediaRecorder.start();
  status.textContent = "🎙️ Recording...";
  recordBtn.disabled = true;
  stopBtn.disabled = false;
};

stopBtn.onclick = async () => {
  mediaRecorder.stop();
  status.textContent = "⏳ Processing...";

  mediaRecorder.onstop = async () => {
    const blob = new Blob(audioChunks, { type: "audio/wav" });
    const formData = new FormData();
    formData.append("audio", blob, "input.wav");

    const res = await fetch("/api/chat", {
      method: "POST",
      body: formData
    });

    const audioBlob = await res.blob();
    player.src = URL.createObjectURL(audioBlob);
    player.play();

    status.textContent = "🤖 Agent responded";
    recordBtn.disabled = false;
    stopBtn.disabled = true;
  };
};
