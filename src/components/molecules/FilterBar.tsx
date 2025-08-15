import React from 'react';
import { Input, Button, Select } from '../atoms';
import { Category, Priority, FilterOptions } from '@/lib/types';

interface FilterBarProps {
  categories: Category[];
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  filters,
  onFiltersChange,
}) => {
  const priorityOptions = [
    { value: '', label: 'All Priorities' },
    { value: 'LOW', label: 'Low' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'HIGH', label: 'High' },
    { value: 'URGENT', label: 'Urgent' },
  ];

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...categories.map(cat => ({ value: cat.id, label: cat.name })),
  ];

  const statusOptions = [
    { value: '', label: 'All Tasks' },
    { value: 'false', label: 'Pending' },
    { value: 'true', label: 'Completed' },
  ];

  const clearFilters = () => {
    onFiltersChange({});
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Input
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={(value) => onFiltersChange({ ...filters, search: value })}
        />
        
        <Select
          options={categoryOptions}
          value={filters.category || ''}
          onChange={(value) => onFiltersChange({ 
            ...filters, 
            category: value ? Number(value) : undefined 
          })}
          placeholder="All Categories"
        />
        
        <Select
          options={priorityOptions}
          value={filters.priority || ''}
          onChange={(value) => onFiltersChange({ 
            ...filters, 
            priority: value as Priority || undefined 
          })}
          placeholder="All Priorities"
        />
        
        <Select
          options={statusOptions}
          value={filters.completed !== undefined ? String(filters.completed) : ''}
          onChange={(value) => onFiltersChange({ 
            ...filters, 
            completed: value ? value === 'true' : undefined 
          })}
          placeholder="All Tasks"
        />
      </div>
      
      <div className="mt-4 flex justify-end">
        <Button variant="secondary" onClick={clearFilters}>
          Clear Filters
        </Button>
      </div>
    </div>
  );
};
