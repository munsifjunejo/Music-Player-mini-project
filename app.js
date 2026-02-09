const audio = document.getElementById("audio");
const progress = document.getElementById("progress");
const playlistDiv = document.getElementById("playlist");

let songs = [];

function loadSong(event) {
  const file = event.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  songs.push({ name: file.name, url: url });

  updatePlaylist();
}

function updatePlaylist() {
  playlistDiv.innerHTML = "";

  songs.forEach((song, index) => {
    const div = document.createElement("div");
    div.innerText = song.name;

    div.onclick = () => {
      audio.src = song.url;
      audio.play();
    };

    playlistDiv.appendChild(div);
  });
}

function playMusic() {
  audio.play();
}

function pauseMusic() {
  audio.pause();
}

function setVolume(value) {
  audio.volume = value;
}

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});
