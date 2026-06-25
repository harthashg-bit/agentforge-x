import { supabase, isConfigured } from './supabaseClient';
import { initialAgents } from '../data/mockData';

const LOCAL_KEY = 'afx_agents';

const getLocalAgents = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialAgents));
    return initialAgents;
  }
  return JSON.parse(data);
};

const setLocalAgents = (agents) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(agents));
};

export const agentService = {
  async getAgents() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('agents')
        .select('*')
        .order('name', { ascending: true });
      if (!error) return data;
      console.error('[Supabase] getAgents error, falling back:', error);
    }
    return getLocalAgents();
  },

  async createAgent(agent) {
    const newAgent = {
      id: isConfigured ? undefined : 'agent-' + Date.now(),
      name: agent.name,
      type: agent.type,
      status: agent.status || 'Idle',
      performance: agent.performance || 100,
      avatar: agent.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${agent.name}`,
      last_activity: 'Created just now',
      interactions: 0,
      error_rate: 0.0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('agents')
        .insert([newAgent])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] createAgent error, falling back:', error);
    }

    const agents = getLocalAgents();
    agents.push(newAgent);
    setLocalAgents(agents);
    return newAgent;
  },

  async updateAgent(id, updates) {
    const updatedFields = {
      ...updates,
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('agents')
        .update(updatedFields)
        .eq('id', id)
        .select();
      if (!error) return data[0];
      console.error('[Supabase] updateAgent error, falling back:', error);
    }

    const agents = getLocalAgents();
    const idx = agents.findIndex(a => a.id === id);
    if (idx !== -1) {
      agents[idx] = { ...agents[idx], ...updatedFields };
      setLocalAgents(agents);
      return agents[idx];
    }
    throw new Error(`Agent not found with ID ${id}`);
  },

  async deleteAgent(id) {
    if (isConfigured) {
      const { error } = await supabase
        .from('agents')
        .delete()
        .eq('id', id);
      if (!error) return true;
      console.error('[Supabase] deleteAgent error, falling back:', error);
    }

    const agents = getLocalAgents();
    const filtered = agents.filter(a => a.id !== id);
    setLocalAgents(filtered);
    return true;
  }
};
