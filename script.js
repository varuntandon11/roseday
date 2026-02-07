const music = document.getElementById("bg-music");

// 🎶 choose the part of the song you want
const startTime = 174; // seconds (where song should start)
const endTime = 250;   // seconds (where song should stop)

function goToPage(pageNumber) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById(`page${pageNumber}`).classList.add('active');

  // Start music on first interaction
  if (music.paused) {
    music.currentTime = startTime;
    music.play();
  }
}

// Stop or loop music at endTime
music.addEventListener("timeupdate", () => {
  if (music.currentTime >= endTime) {
    music.currentTime = startTime; // 🔁 loops only that part
    music.play();
  }
});
