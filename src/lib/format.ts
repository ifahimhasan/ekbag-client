import type { Status } from './types';

const DAY = 86_400_000;
const dhaka = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' });
const utc = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' });
const longDate = utc({ day: 'numeric', month: 'short', year: 'numeric' });
const dayMonth = utc({ day: 'numeric', month: 'short' });
const monthName = utc({ month: 'short' });
const weekday = utc({ weekday: 'short' });

const parse = (date: string) => new Date(`${date}T00:00:00Z`);

/** Today in Bangladesh as YYYY-MM-DD */
export const today = () => dhaka.format(new Date());

export const formatDate = (date: string) => longDate.format(parse(date));
export const formatDayMonth = (date: string) => dayMonth.format(parse(date));
export const formatMonth = (date: string) => monthName.format(parse(date));
export const formatWeekday = (date: string) => weekday.format(parse(date));

/** For a full timestamp, such as the time of a payment */
export const formatTimestamp = (iso: string) => formatDate(dhaka.format(new Date(iso)));

export function formatTime(time: string) {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

export const daysUntil = (date: string) => Math.round((parse(date).getTime() - parse(today()).getTime()) / DAY);

export function whenLabel(date: string) {
  const days = daysUntil(date);
  if (days < 0) return 'Date passed';
  if (days === 0) return 'Today';
  return days === 1 ? 'Tomorrow' : `In ${days} days`;
}

export function neededLabel(date: string) {
  const days = daysUntil(date);
  if (days < 0) return 'The date has passed';
  if (days === 0) return 'Needed today';
  return days === 1 ? 'Needed tomorrow' : `Needed in ${days} days`;
}

export const taka = (amount: number) => `৳${amount.toLocaleString('en-US')}`;
export const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? '';
export const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0]?.toUpperCase() ?? '')
    .join('') || '?';

export const STATUS_LABEL: Record<Status, string> = {
  pending: 'Pending',
  inprogress: 'In progress',
  done: 'Done',
  canceled: 'Canceled',
};
