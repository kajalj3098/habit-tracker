'use client';

import HabitTrackerClient from '@/components/HabitTrackerClient';

export default function Home() {
  return (
    <div className='min-h-screen bg-gray-100 py-8'>
      <div className='max-w-2xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>Habit Tracker</h1>
        <p className='text-gray-600 mb-8'>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>

        <HabitTrackerClient />
      </div>
    </div>
  );
}
