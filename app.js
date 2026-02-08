const audio = document.getElementById("audio");
const library = document.getElementById("library");
const playPause = document.getElementById("playPause");
const nowPlaying = document.getElementById("nowPlaying");

let currentURL = null;

document.getElementById("fileInput").onchange = e => {
  const file = e.target.files[0];
  const url = URL.createObjectURL(file);

  const div = document.createElement("div");
  div.className = "track";
  div.textContent = file.name;

  div.onclick = () => {
    audio.src = url;
    audio.play();
    currentURL = url;
    nowPlaying.textContent = file.name;
    playPause.textContent = "⏸";
  };
const hint = document.getElementById("hint");
if (hint) hint.remove();
library.appendChild(div);
};

playPause.onclick = () => {
  if (!currentURL) return;
  if (audio.paused) {
    audio.play();
    playPause.textContent = "⏸";
  } else {
    audio.pause();
    playPause.textContent = "▶️";
  }
};
