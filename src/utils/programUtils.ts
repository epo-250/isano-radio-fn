import { Program } from "../data/mockData";

const DAY_ABBR: Record<string, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

const isWeekdays = (days: string[]) => {
  const target = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  return days.length === 5 && JSON.stringify(days) === JSON.stringify(target);
};

const isWeekend = (days: string[]) => {
  const target = ["Saturday", "Sunday"];
  return days.length === 2 && JSON.stringify(days) === JSON.stringify(target);
};

export const formatScheduleDays = (days: string[]): string => {
  if (isWeekdays(days)) return "Mon - Fri";
  if (isWeekend(days)) return "Sat - Sun";
  return days.map((d) => DAY_ABBR[d] ?? d).join(", ");
};

export const formatScheduleDaysCompact = (days: string[]): string => {
  // Same logic but compact without spaces around hyphen
  if (isWeekdays(days)) return "Mon-Fri";
  if (isWeekend(days)) return "Sat-Sun";
  return days.map((d) => DAY_ABBR[d] ?? d).join(", ");
};

export const getCategoryColor = (category: Program["category"]): string => {
  switch (category) {
    case "music":
      return "bg-blue-500";
    case "news":
      return "bg-red-500";
    case "entertainment":
      return "bg-purple-500";
    case "community":
      return "bg-green-500";
    case "talk":
      return "bg-orange-500";
    case "sports":
      return "bg-indigo-500";
    default:
      return "bg-gray-500";
  }
};

export const getCategoryLabel = (category: Program["category"]): string => {
  switch (category) {
    case "music":
      return "Music";
    case "news":
      return "News";
    case "entertainment":
      return "Entertainment";
    case "community":
      return "Community";
    case "talk":
      return "Talk";
    case "sports":
      return "Sports";
    default:
      return category;
  }
};

export const getCategoryEmoji = (category: string): string => {
  switch (category) {
    case "music":
      return "🎵";
    case "news":
      return "📰";
    case "talk":
      return "💬";
    case "sports":
      return "⚽";
    case "entertainment":
      return "🎬";
    case "community":
      return "🏘️";
    default:
      return "📻";
  }
};


