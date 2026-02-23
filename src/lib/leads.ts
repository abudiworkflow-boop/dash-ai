import fs from "fs";
import path from "path";

export interface Lead {
  id: string;
  name: string;
  firstMessage: string;
  company: string;
  source: string;
  status: string;
  timestamp: string;
  value: string;
}

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

export function getLeads(): Lead[] {
  try {
    const data = fs.readFileSync(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function addLead(lead: Lead): void {
  const leads = getLeads();
  leads.push(lead);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}
