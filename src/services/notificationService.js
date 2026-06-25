import { supabase, isConfigured } from './supabaseClient';
import { initialNotifications } from '../data/mockData';

const LOCAL_KEY = 'afx_notifications';

const getLocalNotifications = () => {
  const data = localStorage.getItem(LOCAL_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(initialNotifications));
    return initialNotifications;
  }
  return JSON.parse(data);
};

const setLocalNotifications = (notifications) => {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(notifications));
};

export const notificationService = {
  async getNotifications() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) return data;
      console.error('[Supabase] getNotifications error, falling back:', error);
    }
    return getLocalNotifications();
  },

  async createNotification(title, message, type = 'system', severity = 'info') {
    const newNotif = {
      id: isConfigured ? undefined : 'notif-' + Date.now(),
      title,
      message,
      type, // 'system', 'agent', 'workflow', 'security'
      severity, // 'info', 'success', 'warning', 'critical'
      read: false,
      timestamp: 'Just now',
      created_at: new Date().toISOString()
    };

    if (isConfigured) {
      const { data, error } = await supabase
        .from('notifications')
        .insert([newNotif])
        .select();
      if (!error) return data[0];
      console.error('[Supabase] createNotification error, falling back:', error);
    }

    const notifications = getLocalNotifications();
    notifications.unshift(newNotif);
    setLocalNotifications(notifications);
    return newNotif;
  },

  async markAsRead(id) {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('id', id)
        .select();
      if (!error) return data[0];
      console.error('[Supabase] markAsRead error, falling back:', error);
    }

    const notifications = getLocalNotifications();
    const idx = notifications.findIndex(n => n.id === id);
    if (idx !== -1) {
      notifications[idx].read = true;
      setLocalNotifications(notifications);
      return notifications[idx];
    }
    throw new Error(`Notification not found with ID ${id}`);
  },

  async clearAll() {
    if (isConfigured) {
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('read', true); // E.g. clear read ones or all
      if (!error) return true;
      console.error('[Supabase] clearAll error, falling back:', error);
    }

    setLocalNotifications([]);
    return true;
  }
};
