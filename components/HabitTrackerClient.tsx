'use client';

import { useState, useEffect } from 'react';
import { api, Habit } from '@/lib/api';
import HabitForm from './HabitForm';
import HabitList from './HabitList';

export default function HabitTrackerClient() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      setLoading(true);
      const data = await api.habits.getAll();
      setHabits(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (name: string) => {
    try {
      const newHabit = await api.habits.create(name);
      setHabits((prev) => [newHabit, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add habit');
    }
  };

  const handleToggle = async (id: number) => {
    try {
      const completed = await api.habits.toggleCompletion(id);
      setHabits((prev) =>
        prev.map((h) =>
          h.id === id
            ? {
                ...h,
                completed_today: completed,
                streak: completed ? h.streak + 1 : Math.max(0, h.streak - 1),
              }
            : h
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle habit');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.habits.delete(id);
      setHabits((prev) => prev.filter((h) => h.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete habit');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        <p className="text-lg">{error}</p>
        <button
          onClick={loadHabits}
          className="mt-4 text-blue-600 hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <HabitForm onAdd={handleAdd} />
      <HabitList habits={habits} onToggle={handleToggle} onDelete={handleDelete} />
    </>
  );
}
