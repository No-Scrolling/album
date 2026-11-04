const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** `4 Nov 2026, 15:21` in local time. */
export function formatAdded(seconds: number) {
  const date = new Date(seconds * 1000);
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}, ${date.getHours()}:${minutes}`;
}

export function countLabel(count: number) {
  return count === 1 ? "1 item" : `${count} items`;
}
