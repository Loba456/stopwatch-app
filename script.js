let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer = null;
let running = false;
let lapCount = 0;

function updateDisplay() {
  const display = document.getElementById("display");
  const h = String(hours).padStart(2, "0");
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  const ms = String(milliseconds).padStart(3, "0");
  display.textContent = `${h}:${m}:${s}.${ms}`;
}

function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      milliseconds += 10;
      if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes >= 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10);
  }
}

function stopTimer() {
  clearInterval(timer);
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  running = false;
  hours = minutes = seconds = milliseconds = 0;
  lapCount = 0;
  updateDisplay();
  document.getElementById("laps").innerHTML = "";
}

function recordLap() {
  if (running) {
    lapCount++;
    const laps = document.getElementById("laps");
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount}: ${document.getElementById("display").textContent}`;
    laps.prepend(li); // newest lap on top
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");
  const btn = document.getElementById("theme-toggle");
  btn.textContent = document.body.classList.contains("light") ? "🌞" : "🌙";
}

// Event listeners
document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("stop").addEventListener("click", stopTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
document.getElementById("lap").addEventListener("click", recordLap);
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

updateDisplay();
