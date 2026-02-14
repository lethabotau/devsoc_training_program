const times = ["5am","7am","9am","11am","1pm","3pm","5pm","7pm","8pm","10pm","12am","2am"];

const messages = [
    "wayyy tooo early...",
    "sorry twin its still kinda early im not an early bird twin...",
    "Hello, my name is Lethabo, im current a third year (holy unc) studying Computer Science & Economics at UNSW", "", "", "", "", "", "", "", "", ""
];

const range = document.getElementById("timeRange");
const timeText = document.getElementById("timeText");
const statusText = document.getElementById("statusText");
const stats = document.getElementById("stats");

function applyTime(index) {
  const i = Math.max(0, Math.min(times.length - 1, index));
  timeText.textContent = times[i];
  statusText.textContent = messages[i] || "";
  document.body.dataset.time = times[i];
  stats.style.display = i === 2 ? "block" : "none";
}

range.addEventListener("input", () => applyTime(Number(range.value)));
applyTime(Number(range.value));
