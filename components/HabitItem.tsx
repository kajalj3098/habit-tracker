'use client';

import { HabitWithStreak } from '@/lib/storage';

interface HabitItemProps {
  habit: HabitWithStreak;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function HabitItem({ habit, onToggle, onDelete }: HabitItemProps) {
  const buttonClass = habit.completed_today
    ? 'bg-green-500 border-green-500 text-white'
    : 'border-gray-300 hover:border-green-500';

  const headingClass = habit.completed_today ? 'line-through text-gray-500' : '';

  const streakText = habit.streak > 0 ? habit.streak + ' day streak' : 'Start your streak!';

  return (
    <div className='flex items-center gap-4 p-4 bg-white rounded-lg shadow'>
      <button
        onClick={() => onToggle(habit.id)}
        className={'w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ' + buttonClass}
      >
        {habit.completed_today ? '\u2713' : ''}
      </button>

      <div className='flex-1'>
        <h3 className={'font-medium ' + headingClass}>
          {habit.name}
        </h3>
        <p className='text-sm text-gray-500'>
          {habit.streak > 0 ? '\u{1F525} ' + streakText : streakText}
        </p>
      </div>

      <button
        onClick={() => onDelete(habit.id)}
        className='p-2 text-gray-400 hover:text-red-500 transition-colors'
      >
        {'\u2715'}
      </button>
    </div>
  );
}
