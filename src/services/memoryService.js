import { supabase, isConfigured } from './supabaseClient';
import { initialMemoryRecords } from '../data/mockData';

const LOCAL_KEY = 'afx_memories';

const getLocalMemories = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialMemoryRecords));
    return initialMemoryRecords;
  }
  return JSON.parse(data);
};

const setLocalMemories = (memories) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(memories));
};

export const memoryService = {
  async getMemories() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('memory_records')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) return data;
      console.error('[Supabase] getMemories error, falling back:', error);
    }
    return getLocalMemories();
  },

  async searchMemories(query, category = '') {
    const memories = await this.getMemories();
    return memories.filter(m => {
      const matchQuery = !query || 
        m.title.toLowerCase().includes(query.toLowerCase()) || 
        m.content.toLowerCase().includes(query.toLowerCase()) ||
        m.keywords.some(k => k.toLowerCase().includes(query.toLowerCase()));
      
      const matchCategory = !category || m.category === category;
      return matchQuery && matchCategory;
    });
  },

  async createMemory(record) {
    const newRecord = {
      id: isConfigured ? undefined : 'mem-' + Date.now(),
      title: record.title,
      category: record.category || 'Business',
      content: record.content,
      keywords: record.keywords || [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('memory_records')
        .insert([newRecord])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] createMemory error, falling back:', error);
    }

    const memories = getLocalMemories();
    memories.unshift(newRecord);
    setLocalMemories(memories);
    return newRecord;
  }
};
