export const categoryIcons = {
  health: {
    icon: '🏋️',
    name: 'Health',
    color: '#EF4444',
    description: 'Physical wellness, exercise, diet'
  },
  study: {
    icon: '📚',
    name: 'Study',
    color: '#3B82F6',
    description: 'Learning, courses, reading'
  },
  work: {
    icon: '💼',
    name: 'Work',
    color: '#F59E0B',
    description: 'Professional tasks, career goals'
  },
  selfcare: {
    icon: '🧘',
    name: 'Self-care',
    color: '#10B981',
    description: 'Mental health, relaxation, mindfulness'
  },
  learning: {
    icon: '🧠',
    name: 'Learning',
    color: '#8B5CF6',
    description: 'New skills, personal growth'
  }
};

export const getCategoryIcon = (category) => {
  return categoryIcons[category] || categoryIcons.health;
};