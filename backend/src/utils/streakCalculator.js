export const calculateStreak = (completions) => {
  if (!completions || completions.length === 0) {
    return { current: 0, longest: 0 };
  }

  // Sort completions by date
  const sortedDates = completions
    .map(c => c.date)
    .sort((a, b) => new Date(b) - new Date(a));

  // Calculate current streak
  let currentStreak = 0;
  const today = new Date().toISOString().split('T')[0];
  
  // Check if today is completed
  const completedToday = sortedDates.includes(today);
  
  if (completedToday) {
    currentStreak = 1;
    let checkDate = new Date(today);
    
    for (let i = 1; i < sortedDates.length; i++) {
      checkDate.setDate(checkDate.getDate() - 1);
      const checkDateStr = checkDate.toISOString().split('T')[0];
      
      if (sortedDates.includes(checkDateStr)) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 1;
  
  const ascendingDates = [...completions]
    .map(c => c.date)
    .sort((a, b) => new Date(a) - new Date(b));
  
  for (let i = 1; i < ascendingDates.length; i++) {
    const prevDate = new Date(ascendingDates[i - 1]);
    const currDate = new Date(ascendingDates[i]);
    
    const diffTime = currDate - prevDate;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    
    if (diffDays === 1) {
      tempStreak++;
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 1;
    }
  }
  
  longestStreak = Math.max(longestStreak, tempStreak);
  
  return {
    current: currentStreak,
    longest: longestStreak
  };
};

export const checkMilestone = (streak) => {
  const milestones = [7, 30, 100, 365];
  return milestones.includes(streak);
};