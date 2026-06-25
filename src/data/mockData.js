// Mock Data for AgentForge X
// Production-grade seed data for enterprise-level operations

export const initialAgents = [
  {
    id: "agent-1",
    name: "Apex-Coder",
    type: "Coding",
    status: "Running",
    performance: 98,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=apex",
    last_activity: "Active 2m ago",
    interactions: 12450,
    error_rate: 0.45
  },
  {
    id: "agent-2",
    name: "Aegis-Sec",
    type: "Support",
    status: "Running",
    performance: 99,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=aegis",
    last_activity: "Active 5m ago",
    interactions: 8900,
    error_rate: 0.12
  },
  {
    id: "agent-3",
    name: "Atlas-Data",
    type: "Research",
    status: "Running",
    performance: 95,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=atlas",
    last_activity: "Active 10m ago",
    interactions: 15682,
    error_rate: 1.20
  },
  {
    id: "agent-4",
    name: "Nova-Promo",
    type: "Marketing",
    status: "Paused",
    performance: 92,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=nova",
    last_activity: "Paused 1h ago",
    interactions: 5420,
    error_rate: 2.10
  },
  {
    id: "agent-5",
    name: "Helios-Leads",
    type: "Sales",
    status: "Idle",
    performance: 88,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=helios",
    last_activity: "Idle 3h ago",
    interactions: 3120,
    error_rate: 3.40
  },
  {
    id: "agent-6",
    name: "Sentintel-Eye",
    type: "Support",
    status: "Error",
    performance: 45,
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=sentinel",
    last_activity: "Failed 12m ago",
    interactions: 7520,
    error_rate: 12.80
  }
];

export const initialWorkflows = [
  {
    id: "wf-1",
    name: "CI/CD Code Analysis & Deployment",
    trigger: "On Git Push to Main",
    actions: ["Compile code", "Run unit tests", "Static analysis scan", "Deploy to Staging"],
    status: "Active",
    success_rate: 97,
    runs_count: 412
  },
  {
    id: "wf-2",
    name: "Sales Lead Generation Pipeline",
    trigger: "Daily Cron (08:00 AM)",
    actions: ["Scrape LinkedIn profiles", "Verify email addresses", "Insert into Hubspot", "Send cold outreach"],
    status: "Active",
    success_rate: 91,
    runs_count: 128
  },
  {
    id: "wf-3",
    name: "Customer Support Sentiment Triage",
    trigger: "Incoming Help Ticket",
    actions: ["Extract text keywords", "Analyze sentiment polarity", "Assign to agent pool", "Generate draft reply"],
    status: "Running",
    success_rate: 99,
    runs_count: 1420
  },
  {
    id: "wf-4",
    name: "Weekly Intelligence Briefing Generator",
    trigger: "Weekly Cron (Fri 04:00 PM)",
    actions: ["Aggregate market research", "Summarize key developments", "Format PDF report", "Slack report to execs"],
    status: "Idle",
    success_rate: 96,
    runs_count: 52
  }
];

export const initialTasks = [
  {
    id: "task-1",
    title: "Optimize database indexes for scaling",
    priority: "High",
    status: "In Progress",
    assigned_agent: "Apex-Coder",
    due_date: "2026-06-27",
    progress: 65
  },
  {
    id: "task-2",
    title: "Conduct penetration testing on API v3",
    priority: "Critical",
    status: "Pending",
    assigned_agent: "Aegis-Sec",
    due_date: "2026-06-26",
    progress: 0
  },
  {
    id: "task-3",
    title: "Compile competitor analysis report Q2",
    priority: "Medium",
    status: "Completed",
    assigned_agent: "Atlas-Data",
    due_date: "2026-06-24",
    progress: 100
  },
  {
    id: "task-4",
    title: "Design marketing landing page for AI Forge",
    priority: "Low",
    status: "Pending",
    assigned_agent: "Nova-Promo",
    due_date: "2026-06-30",
    progress: 0
  },
  {
    id: "task-5",
    title: "Qualify inbound sales leads",
    priority: "Medium",
    status: "In Progress",
    assigned_agent: "Helios-Leads",
    due_date: "2026-06-28",
    progress: 40
  }
];

export const initialNotifications = [
  {
    id: "notif-1",
    title: "Security Scan Completed",
    message: "Aegis-Sec scanned 12 microservices. 0 critical vulnerabilities found.",
    type: "security",
    severity: "success",
    read: false,
    timestamp: "2m ago"
  },
  {
    id: "notif-2",
    title: "Workflow Failure Alert",
    message: "CI/CD Code Analysis & Deployment aborted at Action 3: Static analysis scan.",
    type: "workflow",
    severity: "critical",
    read: false,
    timestamp: "12m ago"
  },
  {
    id: "notif-3",
    title: "Agent Apex-Coder Overload",
    message: "Apex-Coder current CPU load exceeds 95% due to compilation spikes.",
    type: "agent",
    severity: "warning",
    read: false,
    timestamp: "25m ago"
  },
  {
    id: "notif-4",
    title: "System Update Successful",
    message: "Database schema migration executed successfully by administrative shell.",
    type: "system",
    severity: "info",
    read: true,
    timestamp: "1h ago"
  }
];

export const initialMemoryRecords = [
  {
    id: "mem-1",
    title: "Customer Churn Mitigation Guidelines",
    category: "Business",
    content: "Analysis of Q1 churn indicators shows that seat under-utilization and pricing complexity are the primary drivers. Action directive: trigger automated outreach scripts via Nova-Promo when an account's usage dips by 30% month-over-month.",
    keywords: ["retention", "churn", "pricing", "under-utilization"]
  },
  {
    id: "mem-2",
    title: "Enterprise API Routing & Rate Limits",
    category: "Product Knowledge",
    content: "All inbound traffic must route through the primary API gateway. Rate-limiting is strictly enforced at 1,000 requests per minute per IP address. Core services require mutual TLS validation.",
    keywords: ["api", "gateway", "tls", "security", "rate-limit"]
  },
  {
    id: "mem-3",
    title: "2026 AI Infrastructure Budget Allocation",
    category: "Research",
    content: "Enterprise AI hardware spending is shifting from private nodes to regional spot instance clusters, representing a potential cost saving of 18-22%. Actionable instruction: configure coding tasks to default compilation environments in central cloud regions.",
    keywords: ["compute", "hardware", "costs", "spot-instances"]
  },
  {
    id: "mem-4",
    title: "Customer Support Escalation Path",
    category: "Customer Data",
    content: "Tier-3 support requests must be redirected immediately to internal dev channels. Sentiment analysis lower than 0.3 triggers high-priority slack alerts to the product success squad.",
    keywords: ["escalation", "support", "sentiment", "slack"]
  },
  {
    id: "mem-5",
    title: "Database Failover Protocol",
    category: "Internal Operations",
    content: "In case of primary database disconnect, read replicas should scale up automatically in secondary availability zones. Write requests must cache locally in memory queues up to 5 minutes.",
    keywords: ["database", "failover", "cache", "availability-zones"]
  }
];

export const initialResearchReports = [
  {
    id: "rep-1",
    title: "Agentic AI Growth Patterns in Enterprise",
    category: "AI Industry Trends",
    summary: "An in-depth analysis of autonomous agent loops replacing standard single-prompt LLM architectures in SaaS workflows.",
    details: "Research indicates that by Q4 2026, 75% of fortune 500 companies will have integrated at least 3 multi-agent networks in active business operations. Moving away from linear pipelines to recursive loops allows agents to heal code exceptions, perform self-reflection audits, and generate structured feedback loops.",
    trend_rate: 42
  },
  {
    id: "rep-2",
    title: "SaaS Pricing Optimization & Seat Models",
    category: "Market Insights",
    summary: "Investigation into modern usage-based and performance-aligned credit licensing structures.",
    details: "Seat-based licenses are losing ground to value-based billing. High-productivity enterprise AI platforms are pricing on 'per workflow execution' metrics, aligning billing models directly with productivity scores and labor savings generated by automations.",
    trend_rate: 18
  },
  {
    id: "rep-3",
    title: "Global Enterprise AI Spending Forecast",
    category: "Enterprise AI Spending",
    summary: "Quantifying IT budget shifting toward automation and cognitive intelligence nodes.",
    details: "Global IT budgets for generative AI and agentic software are projected to climb to $137B in 2027, with a 38% CAGR. Over 40% of the funds will be redirected from legacy system maintenance towards autonomous agent workflows.",
    trend_rate: 29
  }
];

export const initialVoiceLogs = [
  {
    id: "voice-1",
    transcript: "start sales lead generation pipeline",
    command: "/run workflow wf-2",
    confidence: 0.962,
    status: "success",
    created_at: "2m ago"
  },
  {
    id: "voice-2",
    transcript: "create coding agent called deployer",
    command: "/create agent Deployer Coding",
    confidence: 0.895,
    status: "success",
    created_at: "10m ago"
  },
  {
    id: "voice-3",
    transcript: "make coffee for the engineering team",
    command: "None",
    confidence: 0.720,
    status: "ignored",
    created_at: "32m ago"
  }
];

export const initialAnalyticsData = {
  performance: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Accuracy (%)",
        data: [94, 95, 97, 96, 98, 99],
        borderColor: "#00F5D4",
        backgroundColor: "rgba(0, 245, 212, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true
      },
      {
        label: "Speed (sec)",
        data: [82, 75, 68, 62, 55, 48],
        borderColor: "#B026FF",
        backgroundColor: "rgba(176, 38, 255, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true
      },
      {
        label: "Efficiency (%)",
        data: [85, 89, 91, 92, 94, 96],
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true
      }
    ]
  },
  productivity: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Daily Tasks Completed",
        data: [142, 185, 210, 195, 245, 95, 80],
        borderColor: "#22C55E",
        backgroundColor: "rgba(34, 197, 94, 0.15)",
        fill: true,
        tension: 0.3,
        borderWidth: 3
      }
    ]
  },
  workflowUsage: {
    labels: ["CI/CD Analysis", "Lead Generation", "Support Sentiment", "Weekly Briefing"],
    datasets: [
      {
        label: "Executions",
        data: [412, 128, 1420, 52],
        backgroundColor: "rgba(176, 38, 255, 0.65)",
        hoverBackgroundColor: "#B026FF",
        borderWidth: 1,
        borderRadius: 4
      },
      {
        label: "Successes",
        data: [400, 116, 1405, 50],
        backgroundColor: "rgba(0, 245, 212, 0.65)",
        hoverBackgroundColor: "#00F5D4",
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  },
  taskDistribution: {
    labels: ["Research", "Coding", "Sales", "Support", "Content"],
    datasets: [
      {
        data: [35, 25, 15, 15, 10],
        backgroundColor: [
          "rgba(0, 245, 212, 0.7)",
          "rgba(176, 38, 255, 0.7)",
          "rgba(59, 130, 246, 0.7)",
          "rgba(34, 197, 94, 0.7)",
          "rgba(244, 63, 94, 0.7)"
        ],
        borderWidth: 1,
        borderColor: "#0A0A12"
      }
    ]
  }
};
