const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ── In-memory stores ──────────────────────────────────────────────────────────
const sessions     = {};   // phone → session object
const messages     = [];   // all conversation log entries
const tickets      = [];   // escalation tickets
let   ticketSeq    = 1000; // auto-increment ticket ID

// ── Session ───────────────────────────────────────────────────────────────────
function getSession(phone) {
  if (!sessions[phone]) {
    sessions[phone] = {
      phone,
      site: null,         // "ivm" | "hunghom" | "concordia"
      playbook: null,     // active playbook id
      playbookStep: 0,    // current step index
      playbookData: {},   // data collected during playbook (card numbers etc.)
      history: [],        // Claude message history
      lastActive: Date.now(),
      escalated: false
    };
  }
  sessions[phone].lastActive = Date.now();
  return sessions[phone];
}

function resetSession(phone) {
  const s = getSession(phone);
  s.site        = null;
  s.playbook    = null;
  s.playbookStep = 0;
  s.playbookData = {};
  s.history     = [];
  s.escalated   = false;
  return s;
}

function clearPlaybook(phone) {
  const s = getSession(phone);
  s.playbook    = null;
  s.playbookStep = 0;
  s.playbookData = {};
}

// ── Message log ───────────────────────────────────────────────────────────────
function logMessage(phone, name, role, text, site) {
  const entry = {
    id:        messages.length + 1,
    phone,
    name:      name || phone,
    role,       // "user" | "bot"
    text,
    site:      site || "unknown",
    ts:        new Date().toISOString()
  };
  messages.push(entry);
  _persist("messages.json", messages.slice(-500)); // keep last 500
  return entry;
}

// ── Escalation tickets ────────────────────────────────────────────────────────
function createTicket({ phone, name, site, issueType, machineId, summary, stepsLog, escalateTo }) {
  const ticket = {
    id:         `TKT-${++ticketSeq}`,
    phone,
    name:       name || phone,
    site,
    issueType,
    machineId:  machineId || "unknown",
    summary,
    stepsLog:   stepsLog || [],
    escalateTo, // "ivm" | "internal" | "human"
    status:     "open",
    createdAt:  new Date().toISOString(),
    resolvedAt: null,
    notes:      ""
  };
  tickets.push(ticket);
  _persist("tickets.json", tickets);
  return ticket;
}

function resolveTicket(id, notes) {
  const t = tickets.find(t => t.id === id);
  if (!t) return null;
  t.status     = "resolved";
  t.resolvedAt = new Date().toISOString();
  t.notes      = notes || "";
  _persist("tickets.json", tickets);
  return t;
}

// ── Stats ─────────────────────────────────────────────────────────────────────
function getStats() {
  const today = new Date().toISOString().slice(0, 10);
  const todayMsgs   = messages.filter(m => m.ts.startsWith(today));
  const openTickets = tickets.filter(t => t.status === "open");
  const activeSessions = Object.values(sessions).filter(
    s => Date.now() - s.lastActive < 30 * 60 * 1000
  );
  return {
    totalMessages:    messages.length,
    messagesToday:    todayMsgs.length,
    userMsgToday:     todayMsgs.filter(m => m.role === "user").length,
    openTickets:      openTickets.length,
    resolvedTickets:  tickets.filter(t => t.status === "resolved").length,
    activeSessions:   activeSessions.length,
    bySite: {
      ivm:       messages.filter(m => m.site === "ivm").length,
      hunghom:   messages.filter(m => m.site === "hunghom").length,
      concordia: messages.filter(m => m.site === "concordia").length
    }
  };
}

// ── Persistence helpers ───────────────────────────────────────────────────────
function _persist(filename, data) {
  try {
    fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2));
  } catch (_) {}
}

function getMessages(limit) { return messages.slice(-(limit || 100)).reverse(); }
function getTickets()       { return [...tickets].reverse(); }

module.exports = {
  getSession, resetSession, clearPlaybook,
  logMessage,
  createTicket, resolveTicket,
  getStats, getMessages, getTickets
};
