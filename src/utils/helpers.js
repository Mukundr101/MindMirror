export const calculateStreak = (entries) => {
  if (entries.length === 0) return 0;
  
  let streak = 0;
  const today = new Date().setHours(0, 0, 0, 0);
  const sortedEntries = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  for (let entry of sortedEntries) {
    const entryDate = new Date(entry.date).setHours(0, 0, 0, 0);
    const daysDiff = Math.floor((today - entryDate) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};