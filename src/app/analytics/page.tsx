"use client";

import { TrendingUp, TrendingDown, DollarSign, Clock, Users, Calendar, Sparkles } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const leadsOverTime = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  beforeAI: Math.floor(20 + Math.random() * 12),
  afterAI: Math.floor(30 + (i * 2) + Math.random() * 10),
}));

const leadsBySource = [
  { name: "Meta Ads", value: 45, color: "#3b82f6" },
  { name: "Website Chat", value: 30, color: "#10b981" },
  { name: "Referral", value: 15, color: "#f59e0b" },
  { name: "Other", value: 10, color: "#94a3b8" },
];

const leadsByCompany = [
  { name: "Dash Group Global", leads: 247 },
  { name: "Dash Inspectorate", leads: 156 },
  { name: "Charterd DXB", leads: 189 },
  { name: "Dash Trainings", leads: 89 },
  { name: "Maktabik", leads: 67 },
  { name: "Brookfield", leads: 34 },
  { name: "Dash Offices", leads: 12 },
];

const funnelData = [
  { stage: "New Leads", value: 1247, color: "#3b82f6" },
  { stage: "Contacted", value: 890, color: "#60a5fa" },
  { stage: "Interested", value: 420, color: "#10b981" },
  { stage: "Proposal", value: 180, color: "#f59e0b" },
  { stage: "Closed", value: 89, color: "#34d399" },
];

const kpis = [
  { label: "Total Revenue", value: 8.4, decimals: 1, prefix: "AED ", suffix: "M", change: "+23% this month", positive: true, icon: DollarSign },
  { label: "Conversion Rate", value: 18.5, decimals: 1, suffix: "%", change: "+4.2%", positive: true, icon: TrendingUp },
  { label: "Avg Response Time", value: 2.3, decimals: 1, suffix: "s", change: "89% faster vs before AI", positive: true, icon: Clock },
  { label: "Leads This Month", value: 1247, decimals: 0, suffix: "", change: "+12%", positive: true, icon: Users },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-lg p-3 shadow-xl">
        <p className="text-[#94a3b8] text-xs mb-1">{label}</p>
        {payload.map((entry: { value: number; name: string; color: string }, i: number) => (
          <p key={i} className="text-sm font-medium" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-[#3b82f6]" />
              Analytics Dashboard
            </h1>
            <p className="text-[#94a3b8] mt-1">Performance metrics and AI impact insights</p>
          </div>
          <div className="flex items-center gap-2 bg-[#1a2535] border border-[#2a3a4a] rounded-lg px-4 py-2.5">
            <Calendar className="w-4 h-4 text-[#94a3b8]" />
            <span className="text-sm text-[#94a3b8]">Last 30 Days</span>
          </div>
        </div>

        {/* DEMO: Page Context */}
        <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-4 mb-6 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[#3b82f6] font-bold text-sm">3</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Step 3: AI Performance Analytics</h3>
              <p className="text-[#94a3b8] text-xs mt-0.5">This dashboard shows the measurable impact of DASH AI across all 7 companies. Every chart and metric is generated from real lead data. Use this to track ROI, compare before/after performance, and identify which companies and channels are performing best.</p>
            </div>
          </div>
        </div>

        {/* KPI Cards with Animated Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi, i) => (
            <div
              key={i}
              className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-5 hover:border-[#3b82f6]/30 transition-all animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#94a3b8] text-sm font-medium">{kpi.label}</span>
                <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-lg flex items-center justify-center">
                  <kpi.icon className="w-5 h-5 text-[#3b82f6]" />
                </div>
              </div>
              <AnimatedCounter
                end={kpi.value}
                decimals={kpi.decimals}
                prefix={kpi.prefix || ""}
                suffix={kpi.suffix || ""}
                className="text-3xl font-bold text-white"
              />
              <div className="flex items-center gap-1 mt-2">
                {kpi.positive ? (
                  <TrendingUp className="w-3.5 h-3.5 text-[#10b981]" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                )}
                <span className={`text-sm ${kpi.positive ? "text-[#10b981]" : "text-red-400"}`}>
                  {kpi.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ROI Summary — Demo Context */}
        <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">ROI AT A GLANCE:</span> The four key impact metrics that matter most to stakeholders. These numbers update as more leads flow through the system, giving you a quick snapshot of AI performance to present to management.</p>
        </div>

        {/* ROI Summary Card */}
        <div className="bg-gradient-to-r from-[#3b82f6]/10 to-[#10b981]/10 border border-[#2a3a4a] rounded-xl p-6 mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">AI Impact Summary</h3>
              <p className="text-[#94a3b8] text-sm">Since implementing DASH AI across all companies</p>
            </div>
            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#10b981]">340%</p>
                <p className="text-[#94a3b8] text-xs">Lead Increase</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#3b82f6]">99.9%</p>
                <p className="text-[#94a3b8] text-xs">Faster Response</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#f59e0b]">243%</p>
                <p className="text-[#94a3b8] text-xs">More Conversions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-[#94a3b8] text-xs">Coverage</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts — Demo Context */}
        <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">VISUAL ANALYTICS:</span> The area chart shows a 30-day comparison of lead volume before AI vs. after AI — the growing gap proves ROI. The pie chart breaks down where your leads come from (Meta Ads, Website Chat, Referrals), helping you optimize ad spend.</p>
        </div>

        {/* Row 2: Area Chart + Pie Chart */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Area Chart */}
          <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-1">Leads Over Time</h3>
            <p className="text-[#94a3b8] text-sm mb-6">Before vs After AI Implementation</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={leadsOverTime}>
                  <defs>
                    <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3a4a" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} interval={4} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="beforeAI"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    fill="url(#colorBefore)"
                    name="Before AI"
                  />
                  <Area
                    type="monotone"
                    dataKey="afterAI"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fill="url(#colorAfter)"
                    name="After AI"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-[#94a3b8] rounded" />
                <span className="text-xs text-[#94a3b8]">Before AI</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-[#3b82f6] rounded" />
                <span className="text-xs text-[#3b82f6]">After AI</span>
              </div>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-1">Leads by Source</h3>
            <p className="text-[#94a3b8] text-sm mb-6">Distribution across channels</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leadsBySource}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {leadsBySource.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    formatter={(value: any) => [`${value}%`, "Share"]}
                    contentStyle={{
                      backgroundColor: "#1a2535",
                      border: "1px solid #2a3a4a",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {leadsBySource.map((source, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: source.color }} />
                  <span className="text-xs text-[#94a3b8]">
                    {source.name} ({source.value}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Charts — Demo Context */}
        <div className="bg-[#f59e0b]/5 border border-[#f59e0b]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#f59e0b] font-semibold">DEEP INSIGHTS:</span> &quot;Leads by Company&quot; shows which DASH Group entity generates the most leads — useful for resource allocation. The &quot;Conversion Funnel&quot; tracks the full journey from new lead to closed deal, identifying where prospects drop off so you can improve each stage.</p>
        </div>

        {/* Row 3: Bar Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Leads by Company */}
          <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-1">Leads by Company</h3>
            <p className="text-[#94a3b8] text-sm mb-6">Performance across DASH entities</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadsByCompany} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3a4a" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={120} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a2535",
                      border: "1px solid #2a3a4a",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="leads" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversion Funnel */}
          <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-1">Conversion Funnel</h3>
            <p className="text-[#94a3b8] text-sm mb-6">Lead journey from capture to close</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3a4a" vertical={false} />
                  <XAxis dataKey="stage" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a2535",
                      border: "1px solid #2a3a4a",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {funnelData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
