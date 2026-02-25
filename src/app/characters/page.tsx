'use client';

import { useState } from 'react';
import { Plus, User } from 'lucide-react';
import CharacterCard from '@/components/CharacterCard';
import TodoList from '@/components/TodoList';

// Placeholder data for characters
const initialCharacters = [
  {
    id: 1,
    name: 'דמות ראשית לדוגמה',
    description: 'פרוטגוניסט הסיפור, במסע לגילוי עצמי.',
    image: '/placeholder.svg',
    todos: [
      { id: 1, text: 'לכתוב סיפור רקע', completed: true },
      { id: 2, text: 'להגדיר מניעים', completed: false },
    ],
  },
  {
    id: 2,
    name: 'דמות משנית לדוגמה',
    description: 'חבר נאמן שמסייע לגיבור הראשי.',
    image: '/placeholder.svg',
    todos: [{ id: 1, text: 'לתאר את מערכת היחסים עם הדמות הראשית', completed: false }],
  },
];

export default function CharactersPage() {
  const [characters, setCharacters] = useState(initialCharacters);

  const handleAddCharacter = () => {
    const newCharacter = {
      id: characters.length + 1,
      name: 'דמות חדשה',
      description: 'תיאור קצר של הדמות.',
      image: '/placeholder.svg',
      todos: [],
    };
    setCharacters([...characters, newCharacter]);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">ניהול דמויות</h1>
        <button
          onClick={handleAddCharacter}
          className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
        >
          <Plus className="w-6 h-6 ml-2" />
          הוסף דמות חדשה
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
