import { supabase, isConfigured } from './supabaseClient';
import { initialResearchReports } from '../data/mockData';

const LOCAL_KEY = 'afx_research';

const getLocalReports = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialResearchReports));
    return initialResearchReports;
  }
  return JSON.parse(data);
};

const setLocalReports = (reports) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(reports));
};

export const researchService = {
  async getReports() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('research_reports')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) return data;
      console.error('[Supabase] getReports error, falling back:', error);
    }
    return getLocalReports();
  },

  async createReport(report) {
    const newReport = {
      id: isConfigured ? undefined : 'rep-' + Date.now(),
      title: report.title,
      category: report.category || 'AI Industry Trends',
      summary: report.summary,
      details: report.details,
      trend_rate: report.trend_rate || 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('research_reports')
        .insert([newReport])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] createReport error, falling back:', error);
    }

    const reports = getLocalReports();
    reports.unshift(newReport);
    setLocalReports(reports);
    return newReport;
  }
};
