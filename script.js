const times = ["5am","7am","9am","11am","1pm","3pm","5pm","7pm","8pm","10pm","12am","2am"];

const range = document.getElementById("timeRange");
const timeText = document.getElementById("timeText");

function applyTime(index) {
  const i = Math.max(0, Math.min(times.length - 1, index));
  timeText.textContent = times[i];
  document.body.dataset.time = times[i];
}

range.addEventListener("input", () => applyTime(Number(range.value)));
applyTime(Number(range.value));
