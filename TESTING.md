# Testing

## Unit tests

- Ran `npm test`.
- All 3 tests passed.
- Verified:
  - Ada Lovelace Day is 8 October 2024.
  - Ada Lovelace Day is 13 October 2020.
  - World Lemur Day is 25 October 2024.
  - International Binturong Day is 11 May 2030.

## Calendar functionality

- Confirmed that the current month loads when the page opens.
- Confirmed that Previous month and Next month change the calendar by one month.
- Confirmed that the Month dropdown and Year input update the heading, caption, and calendar grid.
- Confirmed that each row represents one week and Sunday is the first column.

## Required dates

- October 2024:
  - Ada Lovelace Day appears on Tuesday 8 October.
  - World Lemur Day appears on Friday 25 October.

- October 2020:
  - Ada Lovelace Day appears on Tuesday 13 October.
  - World Lemur Day appears on Friday 30 October.

- May 2030:
  - International Binturong Day appears on Saturday 11 May.

## Dynamic data and shared logic

- Confirmed that the calendar reads commemorative days from `days.json`.
- Confirmed that `web.mjs` and `generate-ical.mjs` both use `getCommemorativeDate()` from `common.mjs`.
- Confirmed that commemorative dates are not hard-coded.

## iCalendar file

- Ran `npm run generate:ical`.
- Confirmed that `days.ics` contains 55 events for 2020–2030.
- Confirmed that each event is a separate `VEVENT` and there is no `RRULE`.
- Imported `days.ics` into Google Calendar.
- Confirmed that World Lemur Day appears on 25 October 2024 as an all-day event.

## Accessibility

- Ran Lighthouse Accessibility in Snapshot mode on October 2024.
- All 20 automated accessibility checks passed.
