'use client';

import { useState } from 'react';
import { Plus, Trash2, Edit, Check } from 'lucide-react';

export default function TodoList({ initialTodos }) {
  const [todos, setTodos] = useState(initialTodos);
  const [newTodo, setNewTodo] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [editingText, setEditingText] = useState('');

  const handleAddTodo = () => {
    if (newTodo.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleStartEditing = (todo) => {
    setEditingTodo(todo.id);
    setEditingText(todo.text);
  };

  const handleSaveEdit = (id) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: editingText } : todo))
    );
    setEditingTodo(null);
    setEditingText('');
  };

  return (
    <div className="space-y-4">
      <div className="flex space-x-2 space-x-reverse">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="הוסף משימה חדשה..."
          className="flex-grow p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
        <button
          onClick={handleAddTodo}
          className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-gray-100 p-3 rounded-md"
          >
            {editingTodo === todo.id ? (
              <div className="flex-grow flex items-center">
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="flex-grow p-1 border rounded-md"
                />
                <button onClick={() => handleSaveEdit(todo.id)} className="mr-2 text-green-500">
                  <Check className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center flex-grow">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                  className="ml-3 w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className={`flex-grow ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                  {todo.text}
                </span>
              </div>
            )}

            <div className="flex items-center space-x-2 space-x-reverse">
              <button onClick={() => handleStartEditing(todo)} className="text-gray-500 hover:text-blue-600">
                <Edit className="w-5 h-5" />
              </button>
              <button onClick={() => handleDeleteTodo(todo.id)} className="text-gray-500 hover:text-red-600">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
