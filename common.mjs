const monthIndexes = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

const dayIndexes = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

const occurrenceNumbers = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
};

export function getCommemorativeDate(year, dayDefinition) {
  const monthIndex = monthIndexes[dayDefinition.monthName];
  const dayIndex = dayIndexes[dayDefinition.dayName];

  if (monthIndex === undefined || dayIndex === undefined) {
    throw new Error("The commemorative day has an invalid month or weekday.");
  }

  if (dayDefinition.occurrence === "last") {
    const lastDayOfMonth = new Date(Date.UTC(year, monthIndex + 1, 0));

    const daysToGoBack = (lastDayOfMonth.getUTCDay() - dayIndex + 7) % 7;

    return new Date(
      Date.UTC(year, monthIndex, lastDayOfMonth.getUTCDate() - daysToGoBack),
    );
  }

  const occurrenceNumber = occurrenceNumbers[dayDefinition.occurrence];

  if (occurrenceNumber === undefined) {
    throw new Error("The commemorative day has an invalid occurrence.");
  }

  const firstDayOfMonth = new Date(Date.UTC(year, monthIndex, 1));

  const daysUntilWeekday = (dayIndex - firstDayOfMonth.getUTCDay() + 7) % 7;

  const dateNumber = 1 + daysUntilWeekday + (occurrenceNumber - 1) * 7;

  const commemorativeDate = new Date(Date.UTC(year, monthIndex, dateNumber));

  if (commemorativeDate.getUTCMonth() !== monthIndex) {
    throw new Error("That occurrence does not exist in this month.");
  }

  return commemorativeDate;
}
