'use client';

import { Habit } from '@/lib/api';
import HabitItem from './HabitItem';

interface HabitListProps {
  habits: Habit[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function HabitList({ habits, onToggle, onDelete }: HabitListProps) {
  if (habits.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No habits yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
