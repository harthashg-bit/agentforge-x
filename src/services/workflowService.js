import { supabase, isConfigured } from './supabaseClient';
import { initialWorkflows } from '../data/mockData';

const LOCAL_KEY = 'afx_workflows';

const getLocalWorkflows = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialWorkflows));
    return initialWorkflows;
  }
  return JSON.parse(data);
};

const setLocalWorkflows = (workflows) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(workflows));
};

export const workflowService = {
  async getWorkflows() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('workflows')
        .select('*')
        .order('name', { ascending: true });
      if (!error) return data;
      console.error('[Supabase] getWorkflows error, falling back:', error);
    }
    return getLocalWorkflows();
  },

  async createWorkflow(workflow) {
    const newWf = {
      id: isConfigured ? undefined : 'wf-' + Date.now(),
      name: workflow.name,
      trigger: workflow.trigger || 'Manual override',
      actions: workflow.actions || [],
      status: workflow.status || 'Idle',
      success_rate: workflow.success_rate || 100,
      runs_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('workflows')
        .insert([newWf])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] createWorkflow error, falling back:', error);
    }

    const workflows = getLocalWorkflows();
    workflows.push(newWf);
    setLocalWorkflows(workflows);
    return newWf;
  },

  async updateWorkflow(id, updates) {
    const updatedFields = {
      ...updates,
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('workflows')
        .update(updatedFields)
        .eq('id', id)
        .select();
      if (!error) return data[0];
      console.error('[Supabase] updateWorkflow error, falling back:', error);
    }

    const workflows = getLocalWorkflows();
    const idx = workflows.findIndex(w => w.id === id);
    if (idx !== -1) {
      workflows[idx] = { ...workflows[idx], ...updatedFields };
      setLocalWorkflows(workflows);
      return workflows[idx];
    }
    throw new Error(`Workflow not found with ID ${id}`);
  },

  async deleteWorkflow(id) {
    if (isConfigured) {
      const { error } = await supabase
        .from('workflows')
        .delete()
        .eq('id', id);
      if (!error) return true;
      console.error('[Supabase] deleteWorkflow error, falling back:', error);
    }

    const workflows = getLocalWorkflows();
    const filtered = workflows.filter(w => w.id !== id);
    setLocalWorkflows(filtered);
    return true;
  }
};
