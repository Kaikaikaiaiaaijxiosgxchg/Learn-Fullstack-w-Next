import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/templates/MainLayout';
import { Header, Dashboard, TaskList } from '../components/organisms';
import { TaskForm, FilterBar } from '../components/molecules';
import { Task, Category, TaskFormData, FilterOptions, TaskStats } from '@/lib/types';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [stats, setStats] = useState<TaskStats>({ total: 0, completed: 0, pending: 0, urgent: 0 });
  const [filters, setFilters] = useState<FilterOptions>({});
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch data
  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category.toString());
      if (filters.priority) params.append('priority', filters.priority);
      if (filters.completed !== undefined) params.append('completed', filters.completed.toString());
      if (filters.search) params.append('search', filters.search);

      const response = await fetch(`/api/tasks?${params}`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchTasks(), fetchCategories(), fetchStats()]);
      setLoading(false);
    };
    loadData();
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  // Task operations
  const handleAddTask = async (data: TaskFormData) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchTasks();
        await fetchStats();
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleUpdateTask = async (data: TaskFormData) => {
    if (!editingTask) return;

    try {
      const response = await fetch(`/api/tasks/${editingTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchTasks();
        await fetchStats();
        setEditingTask(null);
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleToggleComplete = async (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });

      if (response.ok) {
        await fetchTasks();
        await fetchStats();
      }
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchTasks();
        await fetchStats();
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Header onAddTask={() => setShowForm(true)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Dashboard stats={stats} />
        
        <div className="space-y-6">
          <FilterBar
            categories={categories}
            filters={filters}
            onFiltersChange={setFilters}
          />

          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  
                <div className="relative p-4">
                  <TaskForm
                    categories={categories}
                    onSubmit={editingTask ? handleUpdateTask : handleAddTask}
                    initialData={editingTask ? {
                      title: editingTask.title,
                      description: editingTask.description,
                      priority: editingTask.priority,
                      dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 16) : '',
                      categoryId: editingTask.categoryId,
                    } : undefined}
                    isEditing={!!editingTask}
                  />
                  <button
                    onClick={handleCloseForm}
                    className="text-gray-400 hover:text-gray-600 text-2xl absolute top-5 right-7"
                  >
                    ×
                  </button>
                </div>
              </div>
          )}

          <TaskList
            tasks={tasks}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
        </div>
      </main>
    </MainLayout>
  );
}
