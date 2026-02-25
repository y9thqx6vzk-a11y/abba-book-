'use client';

import { useState } from 'react';
import TodoList from './TodoList';
import {ChevronDown, ChevronUp} from "lucide-react";

export default function CharacterCard({ character }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transition-shadow duration-300">
      <div className="flex items-center space-x-4 space-x-reverse mb-4">
        <img src={character.image} alt={character.name} className="w-20 h-20 rounded-full object-cover border-4 border-gray-200" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{character.name}</h2>
          <p className="text-gray-600">{character.description}</p>
        </div>
      </div>

      <button onClick={() => setIsExpanded(!isExpanded)} className="w-full text-right mt-4 text-blue-600 font-semibold flex items-center justify-between">
        <span>משימות לפיתוח הדמות</span>
        {isExpanded ? <ChevronUp/> : <ChevronDown/>}
      </button>

      {isExpanded && (
        <div className="mt-4">
          <TodoList initialTodos={character.todos} />
        </div>
      )}
    </div>
  );
}
