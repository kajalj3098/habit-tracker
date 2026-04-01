export interface Habit {
  id: number;
  name: string;
  created_at: string;
}

export interface HabitWithStreak extends Habit {
  streak: number;
  completed_today: boolean;
}

interface StorageData {
  habits: Habit[];
  completions: { habit_id: number; date: string }[];
}

const STORAGE_KEY = 'habit-tracker-data';

function getData(): StorageData {
  if (typeof window === 'undefined') {
    return { habits: [], completions: [] };
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return { habits: [], completions: [] };
}

function saveData(data: StorageData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getHabitsWithStreaks(): HabitWithStreak[] {
  const { habits, completions } = getData();
  const today = new Date().toISOString().split('T')[0];

  return habits.map((habit) => {
    const habitCompletions = completions
      .filter((c) => c.habit_id === habit.id)
      .map((c) => c.date)
      .sort((a, b) => b.localeCompare(a));

    const completedToday = habitCompletions.includes(today);
    const streak = calculateStreak(habitCompletions);

    return {
      ...habit,
      streak,
      completed_today: completedToday,
    };
  });
}

function calculateStreak(sortedDates: string[]): number {
  if (sortedDates.length === 0) return 0;

  let streak = 0;
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const dateStr of sortedDates) {
    const completionDate = new Date(dateStr);
    completionDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (currentDate.getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === streak) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function addHabit(name: string): Habit {
  const data = getData();
  const newHabit: Habit = {
    id: Date.now(),
    name,
    created_at: new Date().toISOString(),
  };
  data.habits.push(newHabit);
  saveData(data);
  return newHabit;
}

export function deleteHabit(id: number): void {
  const data = getData();
  data.habits = data.habits.filter((h) => h.id !== id);
  data.completions = data.completions.filter((c) => c.habit_id !== id);
  saveData(data);
}

export function toggleCompletion(habitId: number, date?: string): boolean {
  const data = getData();
  const targetDate = date || new Date().toISOString().split('T')[0];
  const existingIndex = data.completions.findIndex(
    (c) => c.habit_id === habitId && c.date === targetDate
  );

  if (existingIndex !== -1) {
    data.completions.splice(existingIndex, 1);
    saveData(data);
    return false;
  } else {
    data.completions.push({ habit_id: habitId, date: targetDate });
    saveData(data);
    return true;
  }
}
