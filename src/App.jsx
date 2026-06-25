import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <DashboardProvider>
      <DashboardLayout>
        <DashboardPage />
      </DashboardLayout>
    </DashboardProvider>
  );
}

export default App;
