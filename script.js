function hideAll() {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
  });
}

function showTryAgain() {
  hideAll();
  document.getElementById("screen2").classList.add("active");
}

function showYes() {
  hideAll();
  document.getElementById("screen3").classList.add("active");
}

function goBack() {
  hideAll();
  document.getElementById("screen1").classList.add("active");
}

function openGift(num) {
  hideAll();
  document.getElementById("gift" + num).classList.add("active");

  if (num === 3) {
    document.getElementById("loveSong").play();
  }
}

function backToGifts() {
  stopSong();
  hideAll();
  document.getElementById("screen3").classList.add("active");
}

function restart() {
  stopSong();
  hideAll();
  document.getElementById("screen1").classList.add("active");
}

function stopSong() {
  const song = document.getElementById("loveSong");
  if (song) {
    song.pause();
    song.currentTime = 0;
  }
}

/* Floating hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (16 + Math.random() * 22) + "px";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 280);
