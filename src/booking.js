import {fetchAPI} from './api';
// Local calendar date as YYYY-MM-DD (toISOString would shift by time zone).
export const today = () => new Date().toLocaleDateString('en-CA');
const parse = d => new Date(d+'T00:00');
export const initializeTimes = () => fetchAPI(new Date());
export const updateTimes = (state,action) => action.date ? fetchAPI(parse(action.date)) : [];
// Returns {field: message}; an empty object means the form is valid.
export function validate({date,time,guests,occasion},times){
  const e={};
  if(!date || date<today()) e.date='Choose today or a later date.';
  if(!times.includes(time)) e.time='Choose an available time.';
  const n=Number(guests);
  if(!Number.isInteger(n)||n<1||n>10) e.guests='Enter 1 to 10 guests. For larger groups, call us.';
  if(!occasion) e.occasion='Choose an occasion.';
  return e;
}
