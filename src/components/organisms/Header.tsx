import React from 'react';
import { Button } from '../atoms';

interface HeaderProps {
  onAddTask: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddTask }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 mb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
            <p className="text-gray-600 mt-1">Organize your tasks efficiently</p>
          </div>
          <Button onClick={onAddTask} variant="primary" size="lg">
            Add New Task
          </Button>
        </div>
      </div>
    </header>
  );
};