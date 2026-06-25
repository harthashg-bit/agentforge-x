import React from 'react';
import SectionHeader from '../common/SectionHeader';
import ChartContainer from '../common/ChartContainer';
import { useAnalytics } from '../../hooks/useAnalytics';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { BarChart2, Activity, TrendingUp, PieChart } from 'lucide-react';

export const AnalyticsDashboard = () => {
  const { analyticsData, systemMetrics } = useAnalytics();

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center h-64 font-mono text-slate-500 animate-pulse">
        Initializing Analytics Engine...
      </div>
    );
  }

  // ChartJS Configuration Options
  const gridColor = 'rgba(37, 37, 71, 0.25)';
  const textColor = '#94a3b8';

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: textColor, font: { family: 'Fira Code, monospace', size: 10 } }
      },
      tooltip: {
        backgroundColor: '#0B0B16',
        titleColor: '#00F5D4',
        bodyColor: '#fff',
        borderColor: 'rgba(0, 245, 212, 0.25)',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Fira Code' } }
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Fira Code' } }
      }
    }
  };

  const areaOptions = {
    ...lineOptions,
    plugins: {
      ...lineOptions.plugins,
      legend: { display: false }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: textColor, font: { family: 'Fira Code, monospace', size: 10 } }
      },
      tooltip: {
        backgroundColor: '#0B0B16',
        titleColor: '#B026FF',
        bodyColor: '#fff',
        borderColor: 'rgba(176, 38, 255, 0.25)',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Fira Code' } }
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Fira Code' } }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: textColor, font: { family: 'Fira Code, monospace', size: 10 } }
      },
      tooltip: {
        backgroundColor: '#0B0B16',
        bodyColor: '#fff',
        borderWidth: 0
      }
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Telemetry Analytics Dashboard"
        subtitle="Performance, execution history, and computational logs visual center"
        telemetry={`API LATENCY: ${systemMetrics.apiLatency}ms`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Agent Performance (Line Chart) */}
        <ChartContainer
          title="Agent Performance Metrics"
          subtitle="Real-time aggregation of speed, accuracy, and operational efficiency"
          glowColor="cyan"
        >
          <Line data={analyticsData.performance} options={lineOptions} />
        </ChartContainer>

        {/* Chart 2: Productivity Trend (Area Chart) */}
        <ChartContainer
          title="Productivity Trend"
          subtitle="Daily total task completions across the workspace grid"
          glowColor="green"
        >
          <Line data={analyticsData.productivity} options={areaOptions} />
        </ChartContainer>

        {/* Chart 3: Workflow Usage (Bar Chart) */}
        <ChartContainer
          title="Workflow Usage History"
          subtitle="Executions vs. successful terminations by routine"
          glowColor="purple"
        >
          <Bar data={analyticsData.workflowUsage} options={barOptions} />
        </ChartContainer>

        {/* Chart 4: Task Distribution (Doughnut Chart) */}
        <ChartContainer
          title="Task Distribution By Category"
          subtitle="Relational focus allocation of cognitive nodes"
          glowColor="blue"
        >
          <Doughnut data={analyticsData.taskDistribution} options={doughnutOptions} />
        </ChartContainer>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
