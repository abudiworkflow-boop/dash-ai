"use client";

import { useState } from "react";
import {
  Settings,
  Building2,
  Users,
  Bot,
  Workflow,
  Shield,
  Link2,
  Globe,
  Edit,
  BarChart3,
  Check,
  Clock,
  AlertCircle,
  Zap,
} from "lucide-react";

const sections = [
  { id: "companies", label: "Companies", icon: Building2 },
  { id: "users", label: "Users & Roles", icon: Users },
  { id: "ai", label: "AI Configuration", icon: Bot },
  { id: "rules", label: "Lead Rules", icon: Workflow },
  { id: "integrations", label: "Integrations", icon: Link2 },
  { id: "security", label: "Security", icon: Shield },
];

const companies = [
  { name: "Dash Group Global", domain: "dashgroupglobal.com", leads: 247, status: "Active" },
  { name: "Dash Inspectorate", domain: "dashinspectorate.com", leads: 156, status: "Active" },
  { name: "Dash Trainings", domain: "dashtrainings.com", leads: 89, status: "Active" },
  { name: "Charterd DXB", domain: "charterdxb.com", leads: 189, status: "Active" },
  { name: "Dash Offices", domain: "dashoffices.ae", leads: 12, status: "Setup" },
  { name: "Maktabik", domain: "maktabik.com", leads: 67, status: "Active" },
  { name: "Brookfield Prologis", domain: "brookfieldprologis.com", leads: 34, status: "Active" },
];

const teamMembers = [
  { name: "Abudi Rahman", role: "Admin", company: "All Companies", leads: 1247, status: "Active" },
  { name: "Mariam Al-Mansoori", role: "Manager", company: "Dash Group Global", leads: 247, status: "Active" },
  { name: "Khalid Bin Saeed", role: "Agent", company: "Dash Inspectorate", leads: 156, status: "Active" },
  { name: "Priya Sharma", role: "Agent", company: "Charterd DXB", leads: 189, status: "Active" },
  { name: "James Mitchell", role: "Manager", company: "Brookfield Prologis", leads: 34, status: "Away" },
];

const integrations = [
  { name: "Meta Ads", description: "Lead capture from Facebook & Instagram ads", status: "connected", icon: "📢" },
  { name: "n8n Workflows", description: "Automated workflow orchestration", status: "connected", icon: "⚡" },
  { name: "Email", description: "Automated email follow-ups and notifications", status: "connected", icon: "📧" },
  { name: "WhatsApp", description: "WhatsApp Business API integration", status: "coming", icon: "💬" },
  { name: "Salesforce", description: "CRM sync and data management", status: "disconnected", icon: "☁️" },
];

export default function Admin() {
  const [activeSection, setActiveSection] = useState("companies");
  const [leadCapture, setLeadCapture] = useState(true);
  const [autoFollowUp, setAutoFollowUp] = useState(true);
  const [language, setLanguage] = useState("auto");
  const [confidence, setConfidence] = useState(85);

  const renderContent = () => {
    switch (activeSection) {
      case "companies":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-2">Companies</h2>
            <p className="text-[#94a3b8] mb-4">Manage DASH Group entities and their AI configurations</p>
            <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3 mb-6">
              <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">MULTI-COMPANY MANAGEMENT:</span> Each card represents one DASH Group company. You can edit AI settings per company, view their lead stats, and toggle their active status. Companies marked &quot;Setup&quot; are being onboarded.</p>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {companies.map((company, i) => (
                <div
                  key={i}
                  className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-5 hover:border-[#3b82f6]/30 transition-all animate-slide-up"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-[#3b82f6]" />
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        company.status === "Active"
                          ? "bg-[#10b981]/15 text-[#10b981]"
                          : "bg-yellow-500/15 text-yellow-400"
                      }`}
                    >
                      {company.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white mb-1">{company.name}</h3>
                  <div className="flex items-center gap-1.5 text-[#94a3b8] text-sm mb-3">
                    <Globe className="w-3.5 h-3.5" />
                    {company.domain}
                  </div>
                  <p className="text-sm text-[#94a3b8] mb-4">{company.leads} leads captured</p>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 bg-[#1a2535] hover:bg-[#243347] border border-[#2a3a4a] text-white text-sm font-medium rounded-lg px-3 py-2 transition-colors">
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 bg-[#3b82f6]/10 hover:bg-[#3b82f6]/20 text-[#3b82f6] text-sm font-medium rounded-lg px-3 py-2 transition-colors">
                      <BarChart3 className="w-3.5 h-3.5" /> Stats
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "users":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-2">Users & Roles</h2>
            <p className="text-[#94a3b8] mb-4">Team members and access management</p>
            <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3 mb-6">
              <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">TEAM ACCESS CONTROL:</span> Define who can see what. Admins see everything, Managers see their company&apos;s leads, Agents only see assigned leads. Role-based permissions ensure data security across all 7 companies.</p>
            </div>
            <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#2a3a4a]">
                    <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Name</th>
                    <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Role</th>
                    <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Company</th>
                    <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Leads</th>
                    <th className="text-left text-xs font-medium text-[#94a3b8] uppercase tracking-wider px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map((member, i) => (
                    <tr key={i} className="border-b border-[#2a3a4a]/50 hover:bg-[#1a2535]/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-[#3b82f6]/10 rounded-full flex items-center justify-center">
                            <span className="text-[#3b82f6] font-semibold text-sm">{member.name.charAt(0)}</span>
                          </div>
                          <span className="font-medium text-sm">{member.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          member.role === "Admin" ? "bg-purple-500/15 text-purple-400" :
                          member.role === "Manager" ? "bg-[#3b82f6]/15 text-[#3b82f6]" :
                          "bg-[#10b981]/15 text-[#10b981]"
                        }`}>
                          {member.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#94a3b8]">{member.company}</td>
                      <td className="px-6 py-4 text-sm font-medium">{member.leads}</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1.5 text-sm ${
                          member.status === "Active" ? "text-[#10b981]" : "text-yellow-400"
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${
                            member.status === "Active" ? "bg-[#10b981]" : "bg-yellow-400"
                          }`} />
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "ai":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-2">AI Configuration</h2>
            <p className="text-[#94a3b8] mb-4">Configure DASH AI behavior and capabilities</p>
            <div className="bg-[#f59e0b]/5 border border-[#f59e0b]/10 rounded-xl px-4 py-3 mb-6">
              <p className="text-[#94a3b8] text-xs"><span className="text-[#f59e0b] font-semibold">AI BRAIN SETTINGS:</span> This is where you fine-tune the AI. Choose the model (speed vs quality), set language preferences, enable/disable lead capture and auto follow-ups, and adjust the confidence threshold for AI responses. All changes take effect immediately.</p>
            </div>
            <div className="space-y-6">
              {/* AI Model */}
              <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-6">
                <h3 className="font-semibold mb-1">AI Model</h3>
                <p className="text-[#94a3b8] text-sm mb-4">Select the AI model for responses</p>
                <div className="relative">
                  <select className="w-full bg-[#1a2535] border border-[#2a3a4a] rounded-lg px-4 py-3 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#3b82f6]">
                    <option>Claude Haiku — Fast & Efficient ✓</option>
                    <option>Claude Sonnet — Balanced</option>
                    <option>Claude Opus — Most Capable</option>
                  </select>
                </div>
              </div>

              {/* Language */}
              <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-6">
                <h3 className="font-semibold mb-1">Response Language</h3>
                <p className="text-[#94a3b8] text-sm mb-4">Choose the default response language</p>
                <div className="flex gap-2">
                  {["arabic", "english", "auto"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        language === lang
                          ? "bg-[#3b82f6] text-white"
                          : "bg-[#1a2535] border border-[#2a3a4a] text-[#94a3b8] hover:text-white"
                      }`}
                    >
                      {lang === "auto" ? "Auto-detect" : lang.charAt(0).toUpperCase() + lang.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Response Time</h3>
                    <p className="text-[#94a3b8] text-sm">How fast should the AI respond</p>
                  </div>
                  <div className="flex items-center gap-2 text-[#10b981]">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium">Instant</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#1a2535] rounded-full">
                  <div className="h-full bg-gradient-to-r from-[#3b82f6] to-[#10b981] rounded-full" style={{ width: "95%" }} />
                </div>
              </div>

              {/* Toggles */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">Lead Capture</h3>
                      <p className="text-[#94a3b8] text-sm">Auto-capture leads from conversations</p>
                    </div>
                    <button
                      onClick={() => setLeadCapture(!leadCapture)}
                      className={`w-12 h-7 rounded-full transition-colors relative ${
                        leadCapture ? "bg-[#10b981]" : "bg-[#2a3a4a]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform ${
                          leadCapture ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">Auto Follow-up</h3>
                      <p className="text-[#94a3b8] text-sm">Send automated follow-up messages</p>
                    </div>
                    <button
                      onClick={() => setAutoFollowUp(!autoFollowUp)}
                      className={`w-12 h-7 rounded-full transition-colors relative ${
                        autoFollowUp ? "bg-[#10b981]" : "bg-[#2a3a4a]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform ${
                          autoFollowUp ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Confidence Threshold */}
              <div className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Confidence Threshold</h3>
                    <p className="text-[#94a3b8] text-sm">Minimum confidence score for AI responses</p>
                  </div>
                  <span className="text-[#3b82f6] font-bold text-lg">{confidence}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                  className="w-full h-2 bg-[#1a2535] rounded-full appearance-none cursor-pointer accent-[#3b82f6]"
                />
              </div>
            </div>
          </div>
        );

      case "integrations":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-2">Integrations</h2>
            <p className="text-[#94a3b8] mb-4">Connected services and third-party tools</p>
            <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3 mb-6">
              <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">CONNECTED ECOSYSTEM:</span> DASH AI integrates with your existing tools. Meta Ads for lead capture, n8n for workflow automation, Email for follow-ups. WhatsApp Business API and Salesforce CRM are on the roadmap — plug-and-play when ready.</p>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {integrations.map((integration, i) => (
                <div
                  key={i}
                  className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-5 hover:border-[#3b82f6]/30 transition-all animate-slide-up"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{integration.icon}</span>
                    {integration.status === "connected" && (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-[#10b981] bg-[#10b981]/10 px-2.5 py-1 rounded-full">
                        <Check className="w-3 h-3" /> Connected
                      </span>
                    )}
                    {integration.status === "coming" && (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-full">
                        <Clock className="w-3 h-3" /> Coming Soon
                      </span>
                    )}
                    {integration.status === "disconnected" && (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full">
                        <AlertCircle className="w-3 h-3" /> Not Connected
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-white mb-1">{integration.name}</h3>
                  <p className="text-[#94a3b8] text-sm">{integration.description}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "rules":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-2">Lead Rules</h2>
            <p className="text-[#94a3b8] mb-4">Automated lead routing and assignment rules</p>
            <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3 mb-6">
              <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">AUTOMATION ENGINE:</span> These rules run automatically via n8n workflows. When a lead comes in, the system assigns it to the right agent, sends a welcome email, and flags high-value opportunities for manager review — zero manual work needed.</p>
            </div>
            <div className="space-y-4">
              {[
                { rule: "Auto-assign Meta Ads leads to nearest available agent", status: "Active", priority: "High" },
                { rule: "Route Website Chat leads to Dash Group Global team", status: "Active", priority: "Medium" },
                { rule: "Flag leads over AED 1M for manager review", status: "Active", priority: "High" },
                { rule: "Send welcome email within 2 minutes of capture", status: "Active", priority: "High" },
                { rule: "Escalate unresponsive leads after 24 hours", status: "Draft", priority: "Low" },
              ].map((item, i) => (
                <div key={i} className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-5 flex items-center justify-between hover:border-[#3b82f6]/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${item.status === "Active" ? "bg-[#10b981]" : "bg-yellow-400"}`} />
                    <div>
                      <p className="font-medium text-sm">{item.rule}</p>
                      <p className="text-[#94a3b8] text-xs mt-0.5">Priority: {item.priority}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    item.status === "Active" ? "bg-[#10b981]/15 text-[#10b981]" : "bg-yellow-500/15 text-yellow-400"
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case "security":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-2">Security</h2>
            <p className="text-[#94a3b8] mb-4">Security settings and access controls</p>
            <div className="bg-red-500/5 border border-red-500/10 rounded-xl px-4 py-3 mb-6">
              <p className="text-[#94a3b8] text-xs"><span className="text-red-400 font-semibold">ENTERPRISE SECURITY:</span> All data is encrypted at rest and in transit. 2FA protects admin access, audit logging tracks every action, and IP whitelisting adds an extra layer of protection. Fully compliant with enterprise security standards.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { label: "Two-Factor Authentication", description: "Require 2FA for all admin users", enabled: true },
                { label: "API Key Encryption", description: "Encrypt all API keys at rest", enabled: true },
                { label: "Audit Logging", description: "Log all admin actions and changes", enabled: true },
                { label: "IP Whitelisting", description: "Restrict access to approved IPs", enabled: false },
              ].map((item, i) => (
                <div key={i} className="bg-[#0f1923] border border-[#2a3a4a] rounded-xl p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
                      <p className="text-[#94a3b8] text-xs">{item.description}</p>
                    </div>
                    <div className={`w-10 h-6 rounded-full ${item.enabled ? "bg-[#10b981]" : "bg-[#2a3a4a]"} relative`}>
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                        item.enabled ? "translate-x-5" : "translate-x-1"
                      }`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 animate-fade-in">
          <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center">
            <Settings className="w-5 h-5 text-[#3b82f6]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Admin Control Panel</h1>
            <p className="text-[#94a3b8]">Manage companies, users, and AI settings</p>
          </div>
        </div>

        {/* DEMO: Page Context */}
        <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-4 mb-6 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[#3b82f6] font-bold text-sm">4</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Step 4: Admin Control Panel</h3>
              <p className="text-[#94a3b8] text-xs mt-0.5">This is the command center. Manage all 7 companies, team members, AI behavior, lead routing rules, integrations, and security — all from one place. Click through each sidebar section to see what&apos;s configurable. Everything here is interactive.</p>
            </div>
          </div>
        </div>

        {/* System Health — Demo Context */}
        <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3 mb-4">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">SYSTEM HEALTH:</span> Real-time status of all connected services. Green = operational, yellow = pending setup. This gives your team instant visibility into whether the AI engine, workflows, and ad integrations are running smoothly.</p>
        </div>

        {/* System Health Bar */}
        <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-[#10b981] rounded-full animate-pulse" />
              <span className="text-sm text-[#94a3b8]">AI Engine</span>
              <span className="text-xs font-medium text-[#10b981]">Operational</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-[#10b981] rounded-full animate-pulse" />
              <span className="text-sm text-[#94a3b8]">n8n Workflows</span>
              <span className="text-xs font-medium text-[#10b981]">Running</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-[#10b981] rounded-full animate-pulse" />
              <span className="text-sm text-[#94a3b8]">Meta Ads API</span>
              <span className="text-xs font-medium text-[#10b981]">Connected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-pulse" />
              <span className="text-sm text-[#94a3b8]">WhatsApp API</span>
              <span className="text-xs font-medium text-yellow-400">Pending</span>
            </div>
          </div>
          <div className="text-xs text-[#94a3b8]">
            Last updated: <span className="text-white font-medium">Just now</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-56 flex-shrink-0">
            <div className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? "bg-[#3b82f6]/15 text-[#3b82f6]"
                        : "text-[#94a3b8] hover:text-white hover:bg-[#0f1923]"
                    }`}
                  >
                    <section.icon className="w-4 h-4 flex-shrink-0" />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 animate-fade-in">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
