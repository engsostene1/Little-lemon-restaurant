import { fetchAPI } from './api';

const MIN_GUESTS = 1;
const MAX_GUESTS = 10;

// Today's local date as YYYY-MM-DD.
// (toISOString() uses UTC, so it could return the wrong day.)
export const today = () => new Date().toLocaleDateString('en-CA');

// Turns "YYYY-MM-DD" into a Date at local midnight.
const parseDate = (date) => new Date(`${date}T00:00`);

// Available times when the form first loads.
export const initializeTimes = () => fetchAPI(new Date());

// Reducer: returns the available times for the selected date.
export const updateTimes = (state, action) => {
  if (!action.date) return [];
  return fetchAPI(parseDate(action.date));
};

// Returns an object of error messages, one per invalid field.
// An empty object means the form is valid.
export function validate({ date, time, guests, occasion }, availableTimes) {
  const errors = {};
  const guestCount = Number(guests);

  if (!date || date < today()) {
    errors.date = 'Choose today or a later date.';
  }

  if (!availableTimes.includes(time)) {
    errors.time = 'Choose an available time.';
  }

  if (
    !Number.isInteger(guestCount) ||
    guestCount < MIN_GUESTS ||
    guestCount > MAX_GUESTS
  ) {
    errors.guests = `Enter ${MIN_GUESTS} to ${MAX_GUESTS} guests. For larger groups, call us.`;
  }

  if (!occasion) {
    errors.occasion = 'Choose an occasion.';
  }

  return errors;
}