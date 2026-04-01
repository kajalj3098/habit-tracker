'use client';

import { useState, useEffect } from 'react';
import { HabitWithStreak, getHabitsWithStreaks, addHabit, toggleCompletion, deleteHabit } from '@/lib/storage';
import HabitForm from './HabitForm';
import HabitList from './HabitList';

export default function HabitTrackerClient() {
  const [habits, setHabits] = useState<HabitWithStreak[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setIsMounted(true);
    setHabits(getHabitsWithStreaks());
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const handleAdd = (name: string) => {
    addHabit(name);
    setHabits(getHabitsWithStreaks());
  };

  const handleToggle = (id: number) => {
    toggleCompletion(id);
    setHabits(getHabitsWithStreaks());
  };

  const handleDelete = (id: number) => {
    deleteHabit(id);
    setHabits(getHabitsWithStreaks());
  };

  if (!isMounted) {
    return (
      <div className='text-center py-12 text-gray-500'>
        <p className='text-lg'>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <HabitForm onAdd={handleAdd} />
      <HabitList
        habits={habits}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </>
  );
}
