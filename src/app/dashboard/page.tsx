"use client";

import { useState, useEffect, useCallback } from "react";
import { Users, UserPlus, Clock, CheckCircle, Eye, AlertTriangle, TrendingUp, Search, Bell, X } from "lucide-react";

interface Lead {
  id: string;
  name: string;
  firstMessage: string;
  company: string;
  source: string;
  status: string;
  timestamp: string;
  value: string;
}

const hardcodedLeads = [
  { id: "h1", name: "Ahmed Saleh", company: "Dash Group Global", source: "Meta Ads", status: "Interested", value: "AED 4.2M", time: "2 hours ago", firstMessage: "", timestamp: "" },
  { id: "h2", name: "Sarah K.", company: "Dash Inspectorate", source: "Website", status: "Follow-up", value: "AED 35K", time: "5 hours ago", firstMessage: "", timestamp: "" },
  { id: "h3", name: "Mohammed Al-Rashidi", company: "Charterd DXB", source: "Referral", status: "Interested", value: "AED 120K", time: "Yesterday", firstMessage: "", timestamp: "" },
  { id: "h4", name: "Fatima Hassan", company: "Dash Offices", source: "Meta Ads", status: "New", value: "AED 28K", time: "Yesterday", firstMessage: "", timestamp: "" },
  { id: "h5", name: "John Davidson", company: "Brookfield", source: "Website", status: "Closed", value: "AED 200K", time: "3 days ago", firstMessage: "", timestamp: "" },
];

function timeAgo(timestamp: string): string {
  const now = Date.now();
  const then = new Date(timestamp).getTime();
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}

const statusColors: Record<string, string> = {
  New: "bg-[#3b82f6]/15 text-[#3b82f6]",
  Interested: "bg-[#10b981]/15 text-[#10b981]",
  "Follow-up": "bg-yellow-500/15 text-yellow-400",
  Closed: "bg-[#94a3b8]/15 text-[#94a3b8]",
  "Not Interested": "bg-red-500/15 text-red-400",
};

interface Toast {
  id: string;
  name: string;
  message: string;
}

export default function Dashboard() {
  const [realLeads, setRealLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [prevLeadCount, setPrevLeadCount] = useState(0);
  const [newLeadIds, setNewLeadIds] = useState<Set<string>>(new Set());

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch("/api/leads");
      const data: Lead[] = await res.json();

      // Check for new leads
      if (prevLeadCount > 0 && data.length > prevLeadCount) {
        const newLead = data[data.length - 1];
        const toastId = `toast-${Date.now()}`;
        setToasts((prev) => [
          ...prev,
          {
            id: toastId,
            name: newLead.name,
            message: newLead.firstMessage || "New lead from website chat",
          },
        ]);
        setNewLeadIds((prev) => new Set([...Array.from(prev), newLead.id]));
        setTimeout(() => removeToast(toastId), 5000);
      }
      setPrevLeadCount(data.length);
      setRealLeads(data);
    } catch {
      // silently fail
    }
  }, [prevLeadCount, removeToast]);

  useEffect(() => {
    fetchLeads();
    const interval = setInterval(fetchLeads, 4000);
    return () => clearInterval(interval);
  }, [fetchLeads]);

  const allLeads = [
    ...realLeads.map((lead) => ({
      ...lead,
      time: timeAgo(lead.timestamp),
      value: lead.value || "TBD",
      isNew: newLeadIds.has(lead.id),
    })),
    ...hardcodedLeads.map((l) => ({ ...l, isNew: false })),
  ];

  const filteredLeads = allLeads.filter((lead) => {
    const matchSearch =
      searchQuery === "" ||
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "All" || lead.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const stats = [
    {
      label: "Total Leads",
      value: (1247 + realLeads.length).toLocaleString(),
      icon: Users,
      change: "+12% this month",
      color: "#3b82f6",
    },
    {
      label: "New This Week",
      value: (89 + realLeads.length).toString(),
      icon: UserPlus,
      change: `+${realLeads.length} today`,
      color: "#10b981",
    },
    {
      label: "Follow-ups Due",
      value: "34",
      icon: Clock,
      change: "\u26a0\ufe0f 8 urgent",
      color: "#f59e0b",
    },
    {
      label: "Closed Deals",
      value: "23",
      icon: CheckCircle,
      change: "AED 2.4M value",
      color: "#10b981",
    },
  ];

  const statuses = ["All", "New", "Interested", "Follow-up", "Closed", "Not Interested"];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* DEMO: Page Context */}
        <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-4 mb-6 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[#3b82f6] font-bold text-sm">2</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Step 2: Live CRM Dashboard</h3>
              <p className="text-[#94a3b8] text-xs mt-0.5">This is your real-time lead management system. Every lead captured by the AI chatbot appears here instantly with a toast notification. Try it now — go to the Website Demo tab, chat with the AI, then come back here to see your lead appear in real-time.</p>
            </div>
          </div>
        </div>

        {/* Toast Notifications */}
        <div className="fixed top-20 right-6 z-50 space-y-3">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="bg-[#1a2535] border border-[#10b981]/30 rounded-xl p-4 shadow-xl shadow-black/30 animate-slide-up flex items-start gap-3 min-w-[300px]"
            >
              <div className="w-8 h-8 bg-[#10b981]/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Bell className="w-4 h-4 text-[#10b981]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#10b981]">New Lead Captured!</p>
                <p className="text-white text-sm font-medium">{toast.name}</p>
                <p className="text-[#94a3b8] text-xs mt-0.5 truncate">{toast.message}</p>
              </div>
              <button onClick={() => removeToast(toast.id)} className="text-[#94a3b8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold">Lead Management System</h1>
            <p className="text-[#94a3b8] mt-1">Track and manage all incoming leads</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse-live" />
              <span className="text-red-400 font-semibold text-sm">Live</span>
            </div>
            {realLeads.length > 0 && (
              <div className="flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full px-4 py-2">
                <span className="text-[#10b981] font-semibold text-sm">{realLeads.length} AI captured</span>
              </div>
            )}
          </div>
        </div>

        {/* Stats — Demo Context */}
        <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">KPI CARDS:</span> Live summary metrics update in real-time. &quot;Total Leads&quot; and &quot;New This Week&quot; automatically increment when the AI captures a new lead. These numbers include both historical data and new AI-captured leads.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-5 hover:border-[#3b82f6]/30 transition-all animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#94a3b8] text-sm font-medium">{stat.label}</span>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#10b981]" />
                <span className="text-sm text-[#10b981]">{stat.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filter — Demo Context */}
        <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">SEARCH & FILTER:</span> Agents can instantly search by name, company, or source. Filter by status to focus on hot leads, follow-ups, or closed deals. This is how your sales team prioritizes their work.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
            <input
              type="text"
              placeholder="Search leads by name, company, or source..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1a2535] border border-[#2a3a4a] rounded-lg pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-[#94a3b8]/50 focus:outline-none focus:border-[#3b82f6] transition-colors"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  filterStatus === s
                    ? "bg-[#3b82f6] text-white"
                    : "bg-[#1a2535] border border-[#2a3a4a] text-[#94a3b8] hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Leads Table — Demo Context */}
        <div className="bg-[#f59e0b]/5 border border-[#f59e0b]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#f59e0b] font-semibold">LEADS TABLE:</span> Every row is a lead. AI-captured leads appear with a green &quot;NEW&quot; badge and highlighted row. The table shows source (Meta Ads, Website Chat, Referral), status, and estimated value. Click &quot;View&quot; to see full lead details and conversation history.</p>
        </div>

        {/* Leads Table */}
        <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl overflow-hidden animate-fade-in">
          <div className="px-6 py-4 border-b border-[#2a3a4a] flex items-center justify-between">
            <h2 className="text-lg font-semibold">All Leads</h2>
            <span className="text-[#94a3b8] text-sm">{filteredLeads.length} leads</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2a3a4a]">
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Name</th>
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Company</th>
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Source</th>
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Value</th>
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Time</th>
                  <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead, i) => (
                  <tr
                    key={lead.id || i}
                    className={`border-b border-[#2a3a4a]/50 hover:bg-[#243347]/50 transition-all ${
                      lead.isNew ? "bg-[#10b981]/5 animate-fade-in" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                          lead.isNew ? "bg-[#10b981]/20" : "bg-[#3b82f6]/10"
                        }`}>
                          <span className={`font-semibold text-sm ${lead.isNew ? "text-[#10b981]" : "text-[#3b82f6]"}`}>
                            {lead.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-sm">{lead.name}</span>
                          {lead.isNew && (
                            <span className="ml-2 text-[10px] font-bold text-[#10b981] bg-[#10b981]/10 px-1.5 py-0.5 rounded">NEW</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#94a3b8]">{lead.company}</td>
                    <td className="px-6 py-4 text-sm text-[#94a3b8]">{lead.source}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          statusColors[lead.status] || statusColors["New"]
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{lead.value}</td>
                    <td className="px-6 py-4 text-sm text-[#94a3b8]">{lead.time}</td>
                    <td className="px-6 py-4">
                      <button className="flex items-center gap-1.5 text-[#3b82f6] hover:text-[#60a5fa] text-sm font-medium transition-colors">
                        <Eye className="w-4 h-4" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {realLeads.length > 0 && (
            <div className="px-6 py-3 border-t border-[#2a3a4a] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#10b981]" />
              <span className="text-[#10b981] text-sm font-medium">
                {realLeads.length} new lead{realLeads.length !== 1 ? "s" : ""} captured via AI chatbot
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
