import { supabase, isConfigured } from './supabaseClient';
import { initialVoiceLogs } from '../data/mockData';

const LOCAL_KEY = 'afx_voice_logs';

const getLocalVoiceLogs = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialVoiceLogs));
    return initialVoiceLogs;
  }
  return JSON.parse(data);
};

const setLocalVoiceLogs = (logs) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(logs));
};

export const voiceService = {
  async getVoiceLogs() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('voice_logs')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) return data;
      console.error('[Supabase] getVoiceLogs error, falling back:', error);
    }
    return getLocalVoiceLogs();
  },

  async logVoiceCommand(transcript, confidence) {
    const command = this.parseTranscriptToCommand(transcript);
    const status = command !== 'None' ? 'success' : 'ignored';

    const newLog = {
      id: isConfigured ? undefined : 'voice-' + Date.now(),
      transcript,
      command,
      confidence: parseFloat(confidence.toFixed(3)),
      status,
      created_at: 'Just now'
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('voice_logs')
        .insert([newLog])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] logVoiceCommand error, falling back:', error);
    }

    const logs = getLocalVoiceLogs();
    logs.unshift(newLog);
    setLocalVoiceLogs(logs);
    return newLog;
  },

  /**
   * Translates natural language speech transcriptions into command console syntax
   * @param {string} transcript Spoken text string
   * @returns {string} Executable command or 'None'
   */
  parseTranscriptToCommand(transcript) {
    const text = transcript.toLowerCase().trim();

    // Run workflow commands
    // E.g., "run workflow code analysis" or "start workflow sales lead"
    if (text.includes('run workflow') || text.includes('start workflow') || text.includes('execute workflow')) {
      if (text.includes('code') || text.includes('ci/cd') || text.includes('deployment')) {
        return '/run workflow wf-1';
      }
      if (text.includes('sales') || text.includes('lead') || text.includes('generation')) {
        return '/run workflow wf-2';
      }
      if (text.includes('support') || text.includes('sentiment') || text.includes('triage')) {
        return '/run workflow wf-3';
      }
      if (text.includes('weekly') || text.includes('intelligence') || text.includes('briefing')) {
        return '/run workflow wf-4';
      }
      return '/run workflow wf-1'; // Default fallback
    }

    // Create Agent commands
    // E.g., "create coding agent called deployer" or "create agent custom marketing"
    if (text.includes('create agent') || text.includes('deploy agent') || text.includes('compile agent')) {
      let type = 'Coding';
      if (text.includes('research') || text.includes('data')) type = 'Research';
      else if (text.includes('support') || text.includes('sec')) type = 'Support';
      else if (text.includes('sales') || text.includes('leads')) type = 'Sales';
      else if (text.includes('marketing') || text.includes('promo')) type = 'Marketing';

      // Attempt to extract name
      let name = 'Agent-' + Math.floor(Math.random() * 100);
      const matches = text.match(/(?:called|named|agent)\s+([a-z0-9-_]+)/i);
      if (matches && matches[1] && !['agent', 'called', 'named', 'coding', 'research', 'support', 'sales', 'marketing'].includes(matches[1])) {
        name = matches[1].charAt(0).toUpperCase() + matches[1].slice(1);
      }

      return `/create agent ${name} ${type}`;
    }

    // Complete task commands
    // E.g., "complete task database" or "complete task index"
    if (text.includes('complete task') || text.includes('finish task') || text.includes('close task')) {
      const match = text.match(/(?:task|finish|complete|close)\s+(.+)/i);
      if (match && match[1]) {
        return `/complete task ${match[1].trim()}`;
      }
      return '/complete task task-1'; // Default fallback
    }

    // Clear memory commands
    if (text.includes('clear memory') || text.includes('flush memory') || text.includes('optimize memory')) {
      return '/clear memory';
    }

    return 'None';
  }
};
