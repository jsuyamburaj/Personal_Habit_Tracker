import { saveAs } from 'file-saver';

export const exportToCSV = (habits, completions) => {
  const headers = ['Habit Title', 'Category', 'Date', 'Completed', 'Streak'];
  
  const rows = [];
  
  habits.forEach(habit => {
    const habitCompletions = completions.filter(c => c.habitId === habit._id);
    
    habitCompletions.forEach(completion => {
      rows.push([
        `"${habit.title}"`,
        habit.category,
        completion.date,
        completion.completed ? 'Yes' : 'No',
        habit.streak?.current || 0
      ]);
    });
  });

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const filename = `habit-tracker-export-${new Date().toISOString().split('T')[0]}.csv`;
  saveAs(blob, filename);
};

export const exportToJSON = (habits, completions) => {
  const data = {
    exportDate: new Date().toISOString(),
    version: '1.0',
    summary: {
      totalHabits: habits.length,
      totalCompletions: completions.length
    },
    habits: habits.map(habit => ({
      id: habit._id,
      title: habit.title,
      category: habit.category,
      color: habit.color,
      reminderTime: habit.reminderTime,
      createdAt: habit.createdAt,
      streak: habit.streak
    })),
    completions: completions.map(completion => ({
      habitId: completion.habitId,
      date: completion.date,
      completed: completion.completed
    }))
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const filename = `habit-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
  saveAs(blob, filename);
};