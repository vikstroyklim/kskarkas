export type LeadSource = "hero" | "quiz" | "project" | "footer" | "leadmagnet";

export type LeadPayload = {
  source: LeadSource;
  name?: string;
  phone?: string;
  contactMethod?: "phone" | "telegram" | "whatsapp";
  projectSlug?: string;
  packageId?: "base" | "comfort" | "premium";
  quiz?: {
    region?: string;
    area?: string;
    floors?: "1" | "2";
    budget?: string;
    timeline?: string;
  };
};

type StoredLead = LeadPayload & { id: string; createdAt: number };

const STORAGE_KEY = "leads_v1";

function readLeads(): StoredLead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredLead[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function writeLeads(next: StoredLead[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function submitLead(payload: LeadPayload) {
  const id = crypto.randomUUID();
  const createdAt = Date.now();
  const lead: StoredLead = { ...payload, id, createdAt };
  const prev = readLeads();
  writeLeads([lead, ...prev].slice(0, 50));
  return lead;
}
