const store = require("./store");

const ESCALATION_CONTACTS = {
  ivm: {
    label: "IVM Technologies (Technical)",
    labelZh: "IVM 科技（技術支援）",
    contact: process.env.IVM_WHATSAPP || "+85290000001",
    email: process.env.IVM_EMAIL || "support@ivm.hk"
  },
  internal: {
    label: "Food Angel Internal Team",
    labelZh: "惜食堂內部團隊",
    contact: process.env.INTERNAL_WHATSAPP || "+85290000002",
    email: process.env.INTERNAL_EMAIL || "ops@foodangel.org.hk"
  },
  human: {
    label: "Human Admin",
    labelZh: "真人管理員",
    contact: process.env.ADMIN_WHATSAPP || "+85290000003",
    email: process.env.ADMIN_EMAIL || "admin@foodangel.org.hk"
  }
};

const SITE_LABELS = {
  ivm:       "IVM Smart Vending (Technical)",
  hunghom:   "Hung Hom Good Mansion 紅磡好住所",
  concordia: "Concordia Tsat Sing Kong 協和七星崗"
};

function escalate({ phone, name, site, playbookId, machineId, collectedData, conversationSnippet }) {
  const pb    = require("./playbooks").PLAYBOOKS[playbookId] || {};
  const target = pb.escalate_to || "internal";
  const contact = ESCALATION_CONTACTS[target];

  const summary = [
    `Issue Type: ${pb.name_en || playbookId || "General"}`,
    `Site: ${SITE_LABELS[site] || site}`,
    `Machine ID: ${machineId || "Not provided"}`,
    Object.entries(collectedData || {}).map(([k, v]) => `${k}: ${v}`).join("\n")
  ].filter(Boolean).join("\n");

  const ticket = store.createTicket({
    phone,
    name,
    site,
    issueType:   pb.name_en || "General Query",
    machineId:   machineId || collectedData?.machineId,
    summary,
    stepsLog:    conversationSnippet || [],
    escalateTo:  target
  });

  const isZh  = /[一-鿿]/.test(conversationSnippet?.join("") || "");
  const reply = isZh
    ? `🚨 *升級工單已建立*\n\n工單編號：*${ticket.id}*\n問題類型：${pb.name_zh || playbookId}\n機台：${machineId || "未提供"}\n升級至：${contact.labelZh}\n\n負責同事會儘快跟進，請保持通訊暢通。\n\n回覆 *menu* 返回主選單。`
    : `🚨 *Escalation Ticket Created*\n\nTicket: *${ticket.id}*\nIssue: ${pb.name_en || playbookId}\nMachine: ${machineId || "Not provided"}\nEscalated to: ${contact.label}\n\nThe team will follow up shortly. Stay reachable.\n\nReply *menu* to return to the main menu.`;

  return { ticket, reply };
}

module.exports = { escalate, ESCALATION_CONTACTS, SITE_LABELS };
