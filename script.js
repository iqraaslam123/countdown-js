const d = document.getElementById("days");
const h = document.getElementById("hours");
const m = document.getElementById("minutes");
const s = document.getElementById("seconds");

const newYear = new Date(new Date().getFullYear() + 1, 0, 1);

setInterval(() => {
  let diff = newYear - new Date();
  let days = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hours = Math.floor(diff / (1000 * 60 * 60) % 24);
  let mins = Math.floor(diff / (1000 * 60) % 60);
  let secs = Math.floor(diff / 1000 % 60);

  d.innerText = days;
  h.innerText = hours;
  m.innerText = mins;
  s.innerText = secs;
}, 1000);
