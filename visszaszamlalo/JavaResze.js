const eventNameInput = document.getElementById("eventName");
const eventDateInput = document.getElementById("eventDate");
const startButton = document.getElementById("startButton");
const eventTitle = document.getElementById("eventTitle");
const message = document.getElementById("message");

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

let countdown;
let isRunning = false;

function setInitialState() {
  days.textContent = "--";
  hours.textContent = "--";
  minutes.textContent = "--";
  seconds.textContent = "--";
  startButton.textContent = "Visszaszámlálás indítása";
  startButton.style.backgroundColor = "";
  isRunning = false;
  document.querySelectorAll(".holiday-btn").forEach((b) => b.classList.remove("active"));
}

setInitialState();

function clearBackgrounds() {
  document.body.classList.remove(
    "bg-ujev",
    "bg-marcius15",
    "bg-husvet",
    "bg-augusztus20",
    "bg-oktober23",
    "bg-mindenszentek",
    "bg-karacsony",
    "bg-verity"
  );
}

function startTimer(targetDate, eventName) {
  eventTitle.textContent = eventName;
  message.textContent = "";

  startButton.textContent = "Újrakezdés";
  startButton.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
  startButton.style.color = "#000000";
  isRunning = true;

  function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      clearInterval(countdown);
      days.textContent = "00";
      hours.textContent = "00";
      minutes.textContent = "00";
      seconds.textContent = "00";
      message.textContent = "Lejárt az idő! 🎉";
      startButton.textContent = "Visszaszámlálás indítása";
      startButton.style.backgroundColor = "";
      isRunning = false;
      return;
    }

    const d = Math.floor(difference / (1000 * 60 * 60 * 24));
    const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const m = Math.floor((difference / (1000 * 60)) % 60);
    const s = Math.floor((difference / 1000) % 60);

    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
  }

  updateCountdown();
  countdown = setInterval(updateCountdown, 1000);
}

startButton.addEventListener("click", () => {
  if (isRunning) {
    clearInterval(countdown);
    clearBackgrounds();
    eventNameInput.value = "";
    eventDateInput.value = "";
    eventTitle.textContent = "Legközelebbi Esemény";
    message.textContent = "";
    setInitialState();
    return;
  }

  const eventName = eventNameInput.value.trim();
  const eventDate = eventDateInput.value;

  if (!eventName || !eventDate) {
    message.textContent = "Töltsd ki az összes mezőt!";
    return;
  }

  const targetDate = new Date(eventDate).getTime();

  if (targetDate <= Date.now()) {
    message.textContent = "Ez az időpont már elmúlt!";
    return;
  }

  document.querySelectorAll(".holiday-btn").forEach((b) => b.classList.remove("active"));
  startTimer(targetDate, eventName);
});

document.querySelectorAll(".holiday-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    clearInterval(countdown);
    clearBackgrounds();

    document.querySelectorAll(".holiday-btn").forEach((b) => b.classList.remove("active"));
    const clickedButton = e.currentTarget;
    clickedButton.classList.add("active");

    const holiday = clickedButton.getAttribute("data-holiday");
    const currentYear = new Date().getFullYear();
    let targetDateStr = "";
    let name = "";

    function getNextDate(monthDayStr) {
      let targetYear = currentYear;
      if (new Date(`${currentYear}-${monthDayStr}T00:00`).getTime() <= Date.now()) {
        targetYear++;
      }
      return `${targetYear}-${monthDayStr}T00:00`;
    }

    switch (holiday) {
      case "ujev":
        document.body.classList.add("bg-ujev");
        name = "Újév 🥂";
        targetDateStr = getNextDate("01-01");
        break;
      case "marcius15":
        document.body.classList.add("bg-marcius15");
        name = "Március 15. ❤️";
        targetDateStr = getNextDate("03-15");
        break;
      case "husvet":
        document.body.classList.add("bg-husvet");
        name = "Húsvét vasárnap 🥚";

        function getEasterDate(year) {
          const a = year % 19;
          const b = year % 4;
          const c = year % 7;
          const d = (19 * a + 24) % 30;
          const e = (2 * b + 4 * c + 6 * d + 5) % 7;
          let day = 22 + d + e;
          let month = 3;
          if (day > 31) {
            day = day - 31;
            month = 4;
          }
          return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T00:00`;
        }

        let targetYearEaster = currentYear;
        let easterDate = getEasterDate(targetYearEaster);
        if (new Date(easterDate).getTime() <= Date.now()) {
          targetYearEaster++;
          easterDate = getEasterDate(targetYearEaster);
        }
        targetDateStr = easterDate;
        break;
      case "augusztus20":
        document.body.classList.add("bg-augusztus20");
        name = "Augusztus 20. 🎆";
        targetDateStr = getNextDate("08-20");
        break;
      case "oktober23":
        document.body.classList.add("bg-oktober23");
        name = "Október 23. ❤️";
        targetDateStr = getNextDate("10-23");
        break;
      case "mindenszentek":
        document.body.classList.add("bg-mindenszentek");
        name = "Mindenszentek 🕯️";
        targetDateStr = getNextDate("11-01");
        break;
      case "karacsony":
        document.body.classList.add("bg-karacsony");
        name = "Karácsony 🎄";
        targetDateStr = getNextDate("12-25");
        break;
      case "verity":
        document.body.classList.add("bg-verity");
        name = "Verity Ünnep 😊";
        targetDateStr = getNextDate("07-12");
        break;
    }

    eventNameInput.value = name;
    eventDateInput.value = targetDateStr.substring(0, 16);

    const targetTime = new Date(targetDateStr).getTime();
    startTimer(targetTime, name);
  });
});
