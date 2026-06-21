import { getCommemorativeDate } from "./common.mjs";
import daysData from "./days.json" with { type: "json" };

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const today = new Date();

const calendarState = {
  year: today.getFullYear(),
  monthIndex: today.getMonth(),
};

const previousMonthButton = document.querySelector("#previous-month-button");

const nextMonthButton = document.querySelector("#next-month-button");

const monthSelect = document.querySelector("#month-select");

const yearInput = document.querySelector("#year-input");

const selectedMonthHeading = document.querySelector("#selected-month");

const calendarCaption = document.querySelector("#calendar-caption");

const calendarBody = document.querySelector("#calendar-body");

function addMonthOptions() {
  monthNames.forEach((monthName, monthIndex) => {
    const option = document.createElement("option");

    option.value = monthIndex;
    option.textContent = monthName;

    monthSelect.append(option);
  });
}

function getDaysInMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

function getFirstWeekdayOfMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
}

function formatDateForTimeElement(year, monthIndex, dayNumber) {
  const monthNumber = String(monthIndex + 1).padStart(2, "0");
  const day = String(dayNumber).padStart(2, "0");

  return `${year}-${monthNumber}-${day}`;
}

function getCommemorativeDaysByDate() {
  const commemorativeDaysByDate = new Map();

  for (const dayDefinition of daysData) {
    const commemorativeDate = getCommemorativeDate(
      calendarState.year,
      dayDefinition,
    );

    if (commemorativeDate.getUTCMonth() !== calendarState.monthIndex) {
      continue;
    }

    const dayNumber = commemorativeDate.getUTCDate();

    const matchingDays = commemorativeDaysByDate.get(dayNumber) ?? [];

    matchingDays.push(dayDefinition.name);

    commemorativeDaysByDate.set(dayNumber, matchingDays);
  }

  return commemorativeDaysByDate;
}

function addCommemorativeDaysToCell(dayCell, commemorativeDays) {
  if (commemorativeDays.length === 0) {
    return;
  }

  const eventList = document.createElement("ul");
  eventList.classList.add("commemorative-days");

  for (const commemorativeDay of commemorativeDays) {
    const eventItem = document.createElement("li");

    eventItem.textContent = commemorativeDay;

    eventList.append(eventItem);
  }

  dayCell.append(eventList);
}

function renderCalendarDays() {
  calendarBody.replaceChildren();

  const firstWeekday = getFirstWeekdayOfMonth(
    calendarState.year,
    calendarState.monthIndex,
  );

  const daysInMonth = getDaysInMonth(
    calendarState.year,
    calendarState.monthIndex,
  );

  const commemorativeDaysByDate = getCommemorativeDaysByDate();

  let dayNumber = 1 - firstWeekday;

  while (dayNumber <= daysInMonth) {
    const weekRow = document.createElement("tr");

    for (let weekday = 0; weekday < 7; weekday += 1) {
      const dayCell = document.createElement("td");

      if (dayNumber < 1 || dayNumber > daysInMonth) {
        dayCell.classList.add("empty-day");
      } else {
        const time = document.createElement("time");

        time.dateTime = formatDateForTimeElement(
          calendarState.year,
          calendarState.monthIndex,
          dayNumber,
        );

        time.textContent = dayNumber;

        dayCell.append(time);

        const commemorativeDays = commemorativeDaysByDate.get(dayNumber) ?? [];

        addCommemorativeDaysToCell(dayCell, commemorativeDays);
      }

      weekRow.append(dayCell);

      dayNumber += 1;
    }

    calendarBody.append(weekRow);
  }
}

function updateMonthDisplay() {
  const monthName = monthNames[calendarState.monthIndex];
  const monthAndYear = `${monthName} ${calendarState.year}`;

  selectedMonthHeading.textContent = monthAndYear;
  calendarCaption.textContent = `Calendar for ${monthAndYear}`;

  monthSelect.value = calendarState.monthIndex;
  yearInput.value = calendarState.year;

  renderCalendarDays();
}

function changeMonth(monthChange) {
  const newDate = new Date(
    calendarState.year,
    calendarState.monthIndex + monthChange,
    1,
  );

  calendarState.year = newDate.getFullYear();
  calendarState.monthIndex = newDate.getMonth();

  updateMonthDisplay();
}

function handleMonthSelection() {
  calendarState.monthIndex = Number(monthSelect.value);

  updateMonthDisplay();
}

function handleYearSelection() {
  const selectedYear = Number(yearInput.value);

  if (
    Number.isInteger(selectedYear) &&
    selectedYear >= 1900 &&
    selectedYear <= 2100
  ) {
    calendarState.year = selectedYear;
  }

  updateMonthDisplay();
}

addMonthOptions();
updateMonthDisplay();

previousMonthButton.addEventListener("click", () => {
  changeMonth(-1);
});

nextMonthButton.addEventListener("click", () => {
  changeMonth(1);
});

monthSelect.addEventListener("change", handleMonthSelection);

yearInput.addEventListener("change", handleYearSelection);
