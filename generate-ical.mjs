import { writeFile } from "node:fs/promises";
import { getCommemorativeDate } from "./common.mjs";
import daysData from "./days.json" with { type: "json" };

function formatIcalDate(date) {
  return date.toISOString().slice(0, 10).replaceAll("-", "");
}

function formatIcalTimestamp(date) {
  return date
    .toISOString()
    .replaceAll("-", "")
    .replaceAll(":", "")
    .replace(/\.\d{3}Z$/, "Z");
}

function escapeIcalText(text) {
  return text
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replaceAll("\n", "\\n");
}

function createEventUid(dayName, dateString) {
  const safeDayName = dayName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${dateString}-${safeDayName}@days-calendar.local`;
}

const generatedAt = formatIcalTimestamp(new Date());

const calendarLines = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Commemorative Days Calendar//EN",
  "CALSCALE:GREGORIAN",
];

let eventCount = 0;

for (let year = 2020; year <= 2030; year += 1) {
  for (const dayDefinition of daysData) {
    const commemorativeDate = getCommemorativeDate(year, dayDefinition);

    const dateString = formatIcalDate(commemorativeDate);

    calendarLines.push(
      "BEGIN:VEVENT",
      `UID:${createEventUid(dayDefinition.name, dateString)}`,
      `DTSTAMP:${generatedAt}`,
      `DTSTART;VALUE=DATE:${dateString}`,
      `SUMMARY:${escapeIcalText(dayDefinition.name)}`,
      "END:VEVENT",
    );

    eventCount += 1;
  }
}

calendarLines.push("END:VCALENDAR");

const outputFile = new URL("./days.ics", import.meta.url);

await writeFile(outputFile, `${calendarLines.join("\r\n")}\r\n`, "utf8");

console.log(`Created days.ics with ${eventCount} events.`);
