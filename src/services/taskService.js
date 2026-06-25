import { supabase, isConfigured } from './supabaseClient';
import { initialTasks } from '../data/mockData';

const LOCAL_KEY = 'afx_tasks';

const getLocalTasks = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialTasks));
    return initialTasks;
  }
  return JSON.parse(data);
};

const setLocalTasks = (tasks) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(tasks));
};

export const taskService = {
  async getTasks() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('tasks')
        .select('*');
      if (!error) return data;
      console.error('[Supabase] getTasks error, falling back:', error);
    }
    return getLocalTasks();
  },

  async createTask(task) {
    const newT = {
      id: isConfigured ? undefined : 'task-' + Date.now(),
      title: task.title,
      priority: task.priority || 'Medium',
      status: task.status || 'Pending',
      assigned_agent: task.assigned_agent || 'Unassigned',
      due_date: task.due_date || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      progress: task.progress || 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('tasks')
        .insert([newT])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] createTask error, falling back:', error);
    }

    const tasks = getLocalTasks();
    tasks.push(newT);
    setLocalTasks(tasks);
    return newT;
  },

  async updateTask(id, updates) {
    const updatedFields = {
      ...updates,
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('tasks')
        .update(updatedFields)
        .eq('id', id)
        .select();
      if (!error) return data[0];
      console.error('[Supabase] updateTask error, falling back:', error);
    }

    const tasks = getLocalTasks();
    const idx = tasks.findIndex(t => t.id === id);
    if (idx !== -1) {
      tasks[idx] = { ...tasks[idx], ...updatedFields };
      setLocalTasks(tasks);
      return tasks[idx];
    }
    throw new Error(`Task not found with ID ${id}`);
  },

  async deleteTask(id) {
    if (isConfigured) {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);
      if (!error) return true;
      console.error('[Supabase] deleteTask error, falling back:', error);
    }

    const tasks = getLocalTasks();
    const filtered = tasks.filter(t => t.id !== id);
    setLocalTasks(filtered);
    return true;
  }
};
