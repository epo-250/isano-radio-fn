import { Program } from "./api";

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

// Sort programs by displayOrder (lower numbers first), then by schedule
export const sortProgramsByDisplayOrder = (programs: Program[]): Program[] => {
  // Create a copy of the array to avoid mutating the original
  const sorted = [...programs].sort((a, b) => {
    // First sort by displayOrder (null/undefined values go last)
    const aOrder = a.displayOrder ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.displayOrder ?? Number.MAX_SAFE_INTEGER;
    
    if (aOrder !== bOrder) {
      return aOrder - bOrder;
    }
    
    // If displayOrder is the same or both null, sort by schedule days
    const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const aFirstDay = a.schedule.days[0] ? dayOrder.indexOf(a.schedule.days[0]) : 999;
    const bFirstDay = b.schedule.days[0] ? dayOrder.indexOf(b.schedule.days[0]) : 999;
    
    if (aFirstDay !== bFirstDay) {
      return aFirstDay - bFirstDay;
    }
    
    // Finally sort by time
    return a.schedule.time.localeCompare(b.schedule.time);
  });
  
  return sorted;
};


