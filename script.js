let timer = document.getElementById("timer");
let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");
let lapBtn = document.getElementById("lapBtn");
let laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;

function updateTime() {
  let currentTime = Date.now() - startTime + elapsedTime;
  let hours = Math.floor(currentTime / (1000 * 60 * 60));
  let minutes = Math.floor((currentTime % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((currentTime % (1000 * 60)) / 1000);

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  timer.textContent = `${hours}:${minutes}:${seconds}`;
}

// Start button
startBtn.addEventListener("click", () => {
  if (!timerInterval) {
    startTime = Date.now();
    timerInterval = setInterval(updateTime, 1000);
  }
});

// Pause button
pauseBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    elapsedTime += Date.now() - startTime;
    timerInterval = null;
  }
});

// Reset button
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = 0;
  elapsedTime = 0;
  timer.textContent = "00:00:00";
  laps.innerHTML = "";
});

// Lap button
lapBtn.addEventListener("click", () => {
  let li = document.createElement("li");
  li.textContent = timer.textContent;
  laps.appendChild(li);
});
