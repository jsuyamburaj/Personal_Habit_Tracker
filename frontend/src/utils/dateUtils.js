import { format, parseISO, differenceInDays, isToday, isYesterday } from 'date-fns';

export const formatDate = (date, formatStr = 'MMM d, yyyy') => {
  return format(parseISO(date), formatStr);
};

export const getRelativeDate = (date) => {
  const parsed = parseISO(date);
  
  if (isToday(parsed)) {
    return 'Today';
  }
  if (isYesterday(parsed)) {
    return 'Yesterday';
  }
  
  return format(parsed, 'MMM d');
};

export const getDatesInRange = (startDate, endDate) => {
  const dates = [];
  let currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    dates.push(format(currentDate, 'yyyy-MM-dd'));
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return dates;
};