'use client';

import { useState } from 'react';

interface HabitFormProps {
  onAdd: (name: string) => void;
}

export default function HabitForm({ onAdd }: HabitFormProps) {
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    onAdd(name.trim());
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className='flex gap-2 mb-6'>
      <input
        type='text'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='New habit...'
        className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
      />
      <button
        type='submit'
        className='px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors'
      >
        Add
      </button>
    </form>
  );
}
