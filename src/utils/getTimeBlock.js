export function getTimeBlock(date = new Date()) {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const time = hours + minutes / 60;

  if (time >= 5 && time < 12.5) {
    return "Morning";
  }

  if (time >= 12.5 && time < 18.5) {
    return "Afternoon";
  }

  return "Evening";
}
