export const mockAgents = [
  {
    id: "agt-1",
    name: "Customer Support Orchestrator",
    status: "running",
    type: "conversational",
    tokenUsage: 342150,
    activeThreads: 12,
    responseTime: "185ms",
    memory: "68%",
    cpu: "24%",
    description: "Orchestrates multi-channel user queries, routes escalations, and drafts replies."
  },
  {
    id: "agt-2",
    name: "Data Pipeline Synthesizer",
    status: "running",
    type: "analytics",
    tokenUsage: 890520,
    activeThreads: 4,
    responseTime: "450ms",
    memory: "82%",
    cpu: "67%",
    description: "Ingests raw API feeds, cleans noise, parses JSON parameters, and indexes vector DBs."
  },
  {
    id: "agt-3",
    name: "Marketing Content Writer",
    status: "idle",
    type: "creative",
    tokenUsage: 156400,
    activeThreads: 0,
    responseTime: "920ms",
    memory: "35%",
    cpu: "2%",
    description: "Generates personalized promotional campaigns, blog structures, and tweet threads."
  },
  {
    id: "agt-4",
    name: "Risk & Compliance Sentinel",
    status: "waiting",
    type: "security",
    tokenUsage: 289100,
    activeThreads: 2,
    responseTime: "310ms",
    memory: "55%",
    cpu: "12%",
    description: "Scans transactional streams for anomaly patterns and flags high-value payouts."
  },
  {
    id: "agt-5",
    name: "Lead Generation Scraper",
    status: "terminated",
    type: "analytics",
    tokenUsage: 45200,
    activeThreads: 0,
    responseTime: "0ms",
    memory: "0%",
    cpu: "0%",
    description: "Extracts contact targets from open B2B indices based on target profile vectors."
  }
];

export const mockLiveEvents = [
  {
    id: "evt-101",
    timestamp: "16:02:15",
    level: "info",
    agentName: "Data Pipeline Synthesizer",
    message: "Ingested batch #4012; 45 records updated successfully.",
    duration: "120ms"
  },
  {
    id: "evt-102",
    timestamp: "16:02:18",
    level: "info",
    agentName: "Customer Support Orchestrator",
    message: "Session resolved for ticket #9822; feedback score: 4.8/5.",
    duration: "250ms"
  },
  {
    id: "evt-103",
    timestamp: "16:02:22",
    level: "warning",
    agentName: "Risk & Compliance Sentinel",
    message: "Transaction amount ($8,500) exceeds average deviation limit.",
    duration: "18ms"
  },
  {
    id: "evt-104",
    timestamp: "16:02:30",
    level: "info",
    agentName: "Marketing Content Writer",
    message: "Draft generated for campaign: 'Summer Launch v2'.",
    duration: "1150ms"
  },
  {
    id: "evt-105",
    timestamp: "16:02:35",
    level: "error",
    agentName: "Risk & Compliance Sentinel",
    message: "Database insertion timed out on connection pool replica-1.",
    duration: "3000ms"
  }
];

export const mockApprovals = [
  {
    id: "app-201",
    timestamp: "15:58:12",
    type: "content_generation",
    agentName: "Marketing Content Writer",
    details: "Send promotional newsletter draft to 25k recipients.",
    input: "Subject: Elevate Your Workflows with NexFlow AI 🚀\n\nHey there! We are excited to announce our brand new autonomous agent templates designed to eliminate manual data piping...",
    confidence: "94.2%",
    status: "pending"
  },
  {
    id: "app-202",
    timestamp: "15:59:01",
    type: "payment_authorization",
    agentName: "Risk & Compliance Sentinel",
    details: "Authorize payout request of $4,250.00 to vendor: ACME-Corp-V4.",
    input: "Payee: ACME Corp LLC\nRouting: ****9821\nAccount: ****1102\nFlag triggered: New payee registration within 24 hours.",
    confidence: "87.5%",
    status: "pending"
  },
  {
    id: "app-203",
    timestamp: "15:59:45",
    type: "database_write",
    agentName: "Data Pipeline Synthesizer",
    details: "Apply schema migration for legacy table metadata fields.",
    input: "ALTER TABLE user_metadata ADD COLUMN ai_personality VARCHAR(50);\nUPDATE user_metadata SET ai_personality = 'neutral' WHERE active = true;",
    confidence: "99.8%",
    status: "pending"
  }
];

export const mockEventHistory = [
  {
    id: "his-301",
    timestamp: "2026-07-04 15:30:12",
    pipelineName: "Customer Support Auto-Sync",
    duration: "4.2s",
    status: "success",
    tokensUsed: 12450,
    triggerSource: "scheduler"
  },
  {
    id: "his-302",
    timestamp: "2026-07-04 15:15:40",
    pipelineName: "Financial Risk Scanning v1",
    duration: "1.8s",
    status: "success",
    tokensUsed: 5600,
    triggerSource: "webhook"
  },
  {
    id: "his-303",
    timestamp: "2026-07-04 14:50:22",
    pipelineName: "Ad Campaign Vector Generation",
    duration: "15.6s",
    status: "failed",
    tokensUsed: 42800,
    triggerSource: "manual"
  },
  {
    id: "his-304",
    timestamp: "2026-07-04 14:10:05",
    pipelineName: "E-Commerce Pipeline Sync",
    duration: "8.1s",
    status: "success",
    tokensUsed: 19500,
    triggerSource: "scheduler"
  },
  {
    id: "his-305",
    timestamp: "2026-07-04 13:22:18",
    pipelineName: "Sentiment Ingestion Stream",
    duration: "3.2s",
    status: "success",
    tokensUsed: 8900,
    triggerSource: "webhook"
  },
  {
    id: "his-306",
    timestamp: "2026-07-04 12:05:44",
    pipelineName: "Knowledge Base RAG Update",
    duration: "24.5s",
    status: "success",
    tokensUsed: 145200,
    triggerSource: "manual"
  },
  {
    id: "his-307",
    timestamp: "2026-07-04 11:40:11",
    pipelineName: "Social Sentiment Monitor",
    duration: "12.8s",
    status: "failed",
    tokensUsed: 31000,
    triggerSource: "webhook"
  }
];

export const mockEventsPerDay = [
  { day: "Mon", count: 240 },
  { day: "Tue", count: 310 },
  { day: "Wed", count: 290 },
  { day: "Thu", count: 420 },
  { day: "Fri", count: 380 },
  { day: "Sat", count: 180 },
  { day: "Sun", count: 220 }
];

export const mockEventTypes = [
  { name: "Info", value: 65, percentage: 65, color: "#10b981", bg: "bg-emerald-500" },
  { name: "Warning", value: 20, percentage: 20, color: "#f59e0b", bg: "bg-amber-500" },
  { name: "Error", value: 15, percentage: 15, color: "#ef4444", bg: "bg-rose-500" }
];

export const mockCompletedVsPending = [
  { label: "10:00", completed: 85, pending: 15 },
  { label: "12:00", completed: 140, pending: 22 },
  { label: "14:00", completed: 110, pending: 35 },
  { label: "16:00", completed: 165, pending: 12 },
  { label: "18:00", completed: 130, pending: 28 }
];

export const mockAgentPerformance = [
  { name: "Orchestrator", speed: 185, tokens: 342, success: 98 },
  { name: "Synthesizer", speed: 450, tokens: 890, success: 95 },
  { name: "Content Writer", speed: 920, tokens: 156, success: 99 },
  { name: "Sentinel", speed: 310, tokens: 289, success: 96 }
];

export const mockRecentEvents = [
  { id: "evt-901", type: "RAG Sync", priority: "Low", status: "Success", time: "16:15:02" },
  { id: "evt-902", type: "Fraud Scan", priority: "High", status: "Blocked", time: "16:14:18" },
  { id: "evt-903", type: "API Ingest", priority: "Medium", status: "Processing", time: "16:12:45" },
  { id: "evt-904", type: "Schema Mig", priority: "High", status: "Success", time: "16:10:05" },
  { id: "evt-905", type: "Lead Scrape", priority: "Low", status: "Success", time: "16:08:22" }
];

export const mockMonitorPipelines = [
  {
    id: "tx-501",
    type: "Customer Refund Audit",
    priority: "High",
    status: "running",
    timestamp: "16:21:40",
    agents: [
      { name: "Reply Agent", progress: 60, status: "active" },
      { name: "Refund Agent", progress: 25, status: "active" },
      { name: "Inventory Agent", progress: 0, status: "idle" }
    ]
  },
  {
    id: "tx-502",
    type: "Product Schema Update",
    priority: "Medium",
    status: "running",
    timestamp: "16:22:05",
    agents: [
      { name: "Reply Agent", progress: 100, status: "completed" },
      { name: "Refund Agent", progress: 85, status: "active" },
      { name: "Inventory Agent", progress: 50, status: "active" }
    ]
  },
  {
    id: "tx-503",
    type: "VIP Account Verification",
    priority: "High",
    status: "running",
    timestamp: "16:22:15",
    agents: [
      { name: "Reply Agent", progress: 30, status: "active" },
      { name: "Refund Agent", progress: 0, status: "idle" },
      { name: "Inventory Agent", progress: 0, status: "idle" }
    ]
  },
  {
    id: "tx-504",
    type: "Warehouse Inventory Restock",
    priority: "Low",
    status: "completed",
    timestamp: "16:18:50",
    agents: [
      { name: "Reply Agent", progress: 100, status: "completed" },
      { name: "Refund Agent", progress: 100, status: "completed" },
      { name: "Inventory Agent", progress: 100, status: "completed" }
    ]
  }
];

export const mockMonitorAgents = [
  {
    id: "agt-901",
    name: "Reply Agent",
    status: "running",
    currentTask: "Drafting escalations responses for ticket #9822",
    lastRun: "16:26:45",
    successRate: "98.8%",
    completedToday: 142,
    responseTime: "185ms"
  },
  {
    id: "agt-902",
    name: "Refund Agent",
    status: "running",
    currentTask: "Checking transaction logs on compliance replica-1",
    lastRun: "16:27:01",
    successRate: "97.5%",
    completedToday: 89,
    responseTime: "450ms"
  },
  {
    id: "agt-903",
    name: "Inventory Agent",
    status: "idle",
    currentTask: "None (Awaiting pipeline trigger)",
    lastRun: "16:15:30",
    successRate: "99.2%",
    completedToday: 210,
    responseTime: "310ms"
  },
  {
    id: "agt-904",
    name: "HR Agent",
    status: "failed",
    currentTask: "Database insertion timed out on replica-3",
    lastRun: "16:05:12",
    successRate: "95.4%",
    completedToday: 35,
    responseTime: "920ms"
  }
];

export const mockHumanApprovals = [
  {
    id: "app-301",
    customer: "Acme Corp",
    request: "Refund Transaction #4928",
    amount: "$4,250.00",
    reason: "New payee registration within 24 hours threshold",
    recommendation: "Approve - Low historical variance detected",
    confidence: "94.2%",
    details: "Payee: Acme Corp LLC\nRouting: ****9821\nAccount: ****1102\nFlag triggered: New payee registration within 24 hours.\nRisk Assessment: Negative flag cleared by risk engine vector analysis."
  },
  {
    id: "app-302",
    customer: "Globex Corporation",
    request: "Payout Processing Request",
    amount: "$12,850.00",
    reason: "Payout amount exceeds standard rolling average limit",
    recommendation: "Review - Moderate risk flagged on location metrics",
    confidence: "82.5%",
    details: "Payee: Globex Europe Branch\nRouting: ****4052\nAccount: ****8820\nLocation mismatch: Inbound request routed from proxy endpoint."
  },
  {
    id: "app-303",
    customer: "Initech LLC",
    request: "Marketing Content Campaign Newsletter",
    amount: "N/A (Bulk Campaign)",
    reason: "Mass newsletter dissemination parameters triggered",
    recommendation: "Approve - Content text matches template constraints",
    confidence: "98.5%",
    details: "Subject: Elevate Your Workflows with NexFlow AI 🚀\n\nHey there! We are excited to announce our brand new autonomous agent templates designed to eliminate manual data piping..."
  }
];

export const mockEventHistoryFull = [
  { id: "evt-801", event: "Customer Refund Compliance Audit", date: "2026-07-04 15:30:12", status: "success", timeSaved: "4.5m" },
  { id: "evt-802", event: "Globex Payout Security Scan", date: "2026-07-04 15:15:40", status: "success", timeSaved: "12.8m" },
  { id: "evt-803", event: "Ad Campaign Copy Vector Creation", date: "2026-07-04 14:50:22", status: "failed", timeSaved: "0m" },
  { id: "evt-804", event: "Initech Newsletter Bulk Dispatch", date: "2026-07-04 14:10:05", status: "success", timeSaved: "45.0m" },
  { id: "evt-805", event: "API Stream DB Replica Sync", date: "2026-07-04 13:22:18", status: "success", timeSaved: "2.1m" },
  { id: "evt-806", event: "B2B Scraper Contact Vectoring", date: "2026-07-04 12:05:44", status: "success", timeSaved: "24.6m" },
  { id: "evt-807", event: "Social Buffer Automation Sync", date: "2026-07-04 11:40:11", status: "failed", timeSaved: "0m" },
  { id: "evt-808", event: "Product Schema Catalog Push", date: "2026-07-04 11:15:02", status: "success", timeSaved: "8.4m" },
  { id: "evt-809", event: "Lead Vectors Extraction Run", date: "2026-07-04 10:45:10", status: "success", timeSaved: "15.2m" },
  { id: "evt-810", event: "Anomaly Pattern Sentinel check", date: "2026-07-04 10:20:45", status: "success", timeSaved: "6.0m" },
  { id: "evt-811", event: "Replica Ingestion compression sync", date: "2026-07-04 09:55:18", status: "success", timeSaved: "3.2m" },
  { id: "evt-812", event: "Fraud Shield Real-time Scan", date: "2026-07-04 09:12:05", status: "failed", timeSaved: "0m" },
  { id: "evt-813", event: "Billing Reconcile Auto-Sync", date: "2026-07-04 08:40:30", status: "success", timeSaved: "38.5m" },
  { id: "evt-814", event: "Vector Index Rebuild Task", date: "2026-07-04 08:15:00", status: "success", timeSaved: "1.5h" }
];
