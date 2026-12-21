// Local mock of the booking API: swap these two functions for real requests.
export function fetchAPI(date){
  const odd = date.getDate() % 2;
  return ['17:00','18:00','19:00','20:00','21:00','22:00'].filter((_,i)=>i%3!==odd);
}
export const submitAPI = data => Boolean(data);
