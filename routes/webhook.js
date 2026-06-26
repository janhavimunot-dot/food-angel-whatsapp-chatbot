const router    = require("express").Router();
const { MessagingResponse } = require("twilio").twiml;
const Anthropic  = require("@anthropic-ai/sdk");
const store      = require("../store");
const db         = require("../db");
const { PLAYBOOKS, detectPlaybook, isDone, isProblem, getStep } = require("../playbooks");
const { escalate } = require("../escalation");
const FAQS       = require("../faqs");

const anthropic  = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Constants ─────────────────────────────────────────────────────────────────
const GREETING_WORDS = ["hi", "hello", "start", "menu", "help", "你好", "開始", "主選單", "reset", "restart"];

const WELCOME = `👋 *Welcome to Food Angel 惜食堂 Support*

Please select your service:

1️⃣  *IVM Smart Vending Machine*
     Technical / Supplier Support

2️⃣  *Hung Hom Good Mansion 紅磡好住所*
     Frozen Meal Service

3️⃣  *Concordia Tsat Sing Kong 協和七星崗*
     Frozen Meal Service

Reply *1*, *2*, or *3* to begin.
回覆 *1*、*2* 或 *3* 開始。`;

const SITE_NAMES = {
  ivm:       "IVM Smart Vending Machine",
  hunghom:   "Hung Hom Good Mansion 紅磡好住所",
  concordia: "Concordia Tsat Sing Kong 協和七星崗"
};

// ── Utility ───────────────────────────────────────────────────────────────────
function detectLang(text) {
  return /[一-鿿㐀-䶿]/.test(text) ? "zh" : "en";
}

function extractMachineId(text) {
  const m = text.match(/\b([A-Z]{2,5}\d{3,4})\b/i);
  return m ? m[1].toUpperCase() : null;
}

function extractCardNumber(text) {
  const m = text.match(/\d{7,8}(?:\(\d\))?/);
  return m ? m[0] : null;
}

// ── Claude FAQ handler ────────────────────────────────────────────────────────
function buildSystemPrompt(site) {
  const faq = FAQS[site];
  const kb  = faq.entries.map((e, i) => `Q${i+1}: ${e.q}\nA${i+1}: ${e.a}`).join("\n\n");
  return `You are a helpful WhatsApp support assistant for Food Angel (惜食堂), a Hong Kong non-profit providing frozen meal services through smart vending machines.

You are assisting with: ${faq.name}

Rules:
- Answer based ONLY on the FAQ knowledge base below.
- If the user writes in Chinese/Cantonese, reply in Traditional Chinese.
- If in English, reply in English.
- Keep answers under 250 words and WhatsApp-friendly (use *bold* for key terms).
- If you cannot find the answer, say so and suggest they type *escalate* for human support.
- Never make up information.

=== FAQ KNOWLEDGE BASE ===
${kb}
=== END ===`;
}

// Local FAQ keyword search fallback when Claude API is unavailable
function localFaqSearch(site, query) {
  const faq = FAQS[site];
  if (!faq) return null;
  const q = query.toLowerCase();
  const terms = q.split(/\s+/).filter(t => t.length > 1);

  let best = null, bestScore = 0;
  for (const entry of faq.entries) {
    const haystack = (entry.q + " " + entry.a).toLowerCase();
    const score = terms.reduce((s, t) => s + (haystack.includes(t) ? 1 : 0), 0);
    if (score > bestScore) { bestScore = score; best = entry; }
  }
  if (!best || bestScore === 0) return null;
  return `*${best.q}*\n\n${best.a}`;
}

async function askClaude(session, userMsg) {
  session.history.push({ role: "user", content: userMsg });
  const hist = session.history.slice(-8);
  const lang = detectLang(userMsg);

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await anthropic.messages.create({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 400,
        system: buildSystemPrompt(session.site),
        messages: hist
      });
      const reply = res.content[0].text;
      session.history.push({ role: "assistant", content: reply });
      return reply;
    } catch (err) {
      if (attempt === 0) await new Promise(r => setTimeout(r, 1500));
    }
  }

  // Claude unavailable — fall back to local keyword search
  const localMatch = localFaqSearch(session.site, userMsg);
  if (localMatch) {
    session.history.push({ role: "assistant", content: localMatch });
    return localMatch;
  }
  return lang === "zh"
    ? "找不到相關答案。如需進一步協助，請回覆 *escalate* 聯絡真人支援。"
    : "I couldn't find a specific answer to that. Reply *escalate* to reach a human support agent.";
}

// ── Playbook engine ───────────────────────────────────────────────────────────
function startPlaybook(phone, pb, lang) {
  const session = store.getSession(phone);
  session.playbook     = pb.id;
  session.playbookStep = 0;
  session.playbookData = {};
  const intro = lang === "zh"
    ? `📋 *開始排查：${pb.name_zh}*\n\n我會帶你逐步解決問題。\n\n`
    : `📋 *Troubleshooting: ${pb.name_en}*\n\nI'll walk you through this step by step.\n\n`;
  return intro + getStep(pb, 0, lang);
}

async function continuePlaybook(phone, msg, session) {
  const pb   = PLAYBOOKS[session.playbook];
  const lang = detectLang(msg);
  if (!pb) return null;

  const step = session.playbookStep;

  // Special handling: card_error step 2 — try to extract & look up card number
  if (pb.id === "card_error" && step === 1) {
    const cardNo  = extractCardNumber(msg);
    const machine = extractMachineId(msg);
    if (cardNo) session.playbookData.cardNumber = cardNo;
    if (machine) session.playbookData.machineId = machine;

    // Attempt lookup
    if (cardNo) {
      const result = db.lookupCard(cardNo);
      session.playbookStep++;
      if (result.found) {
        const statusEmoji = result.status === "active" ? "✅" : "🔴";
        return lang === "zh"
          ? `${statusEmoji} *查核結果*\n\n找到記錄：\n• 姓名：${result.name}\n• 單位：${result.flat}\n• 每日配額：${result.dailyQuota} 盒\n• 帳戶狀態：${result.status === "active" ? "有效" : "已暫停"}\n\n${result.status !== "active" ? "⚠️ 帳戶已暫停，需要升級至惜食堂處理。回覆 *完成* 以升級。" : "如配額或資料有誤，回覆 *升級* 聯絡惜食堂更正。"}`
          : `${statusEmoji} *Lookup Result*\n\nRecord found:\n• Name: ${result.nameEn}\n• Flat: ${result.flat}\n• Daily quota: ${result.dailyQuota} boxes\n• Status: ${result.status}\n\n${result.status !== "active" ? "⚠️ Account is suspended. Reply *done* to escalate to Food Angel." : "If the quota or details are wrong, reply *escalate* to raise a correction."}`;
      } else {
        return lang === "zh"
          ? `❌ *查不到記錄*\n\n找不到八達通號碼 *${cardNo}*。\n\n可能原因：\n• 號碼輸入有誤（請確認包括括號內數字）\n• 資料尚未上傳至系統\n\n回覆 *完成* 以升級至惜食堂，由職員人手核查及更正。`
          : `❌ *Card Not Found*\n\nNo record for Octopus card *${cardNo}*.\n\nPossible reasons:\n• Incorrect number (check digits in brackets)\n• Not yet uploaded to system\n\nReply *done* to escalate to the Food Angel team for manual correction.`;
      }
    }
  }

  // Normal playbook flow
  if (isDone(msg) || (step > 0 && !isProblem(msg))) {
    // Advance to next step
    session.playbookStep++;
    const nextStep = getStep(pb, session.playbookStep, lang);
    if (nextStep) {
      return nextStep;
    }
    // Playbook exhausted — escalate
    return await doEscalation(phone, session, lang);
  }

  if (isProblem(msg) && step < pb.steps.length - 1) {
    // Jump to next step on problem
    session.playbookStep++;
    return getStep(pb, session.playbookStep, lang)
      || await doEscalation(phone, session, lang);
  }

  // Re-send current step
  return getStep(pb, step, lang);
}

async function doEscalation(phone, session, lang) {
  const machineId = session.playbookData.machineId || extractMachineId(
    session.history.map(h => h.content).join(" ")
  );
  const recentMsgs = session.history.slice(-6).map(h => `[${h.role}] ${h.content}`);
  const { ticket, reply } = escalate({
    phone,
    name:               session.name || phone,
    site:               session.site,
    playbookId:         session.playbook,
    machineId,
    collectedData:      session.playbookData,
    conversationSnippet: recentMsgs
  });

  // Clear playbook state
  const { clearPlaybook } = require("../store");
  session.playbook     = null;
  session.playbookStep = 0;
  session.escalated    = true;

  return reply;
}

// ── Main webhook ──────────────────────────────────────────────────────────────
router.post("/", async (req, res) => {
  const twiml  = new MessagingResponse();
  const msg    = (req.body.Body || "").trim();
  const phone  = req.body.From   || "unknown";
  const name   = req.body.ProfileName || "";
  const lang   = detectLang(msg);

  const session = store.getSession(phone);
  if (name) session.name = name;

  store.logMessage(phone, name, "user", msg, session.site);

  let reply = "";

  try {
    const lower = msg.toLowerCase();

    // ── Escalate command ────────────────────────────────────────────────────
    if (lower === "escalate" || lower === "升級" || lower === "人工客服") {
      if (session.site) {
        reply = await doEscalation(phone, session, lang);
      } else {
        reply = lang === "zh"
          ? "請先選擇服務地點（回覆 *1*、*2* 或 *3*），再請求升級。"
          : "Please select your service location first (reply *1*, *2*, or *3*), then request escalation.";
      }
    }
    // ── Greeting / reset ────────────────────────────────────────────────────
    else if (GREETING_WORDS.some(w => lower === w || lower.startsWith(w + " "))) {
      store.resetSession(phone);
      reply = WELCOME;
    }
    // ── Machine status lookup ────────────────────────────────────────────────
    else if (/^status\s+\w+/i.test(msg)) {
      const kioskId = msg.split(/\s+/)[1];
      const machine = db.lookupMachine(kioskId);
      if (machine.found) {
        const icon = machine.status === "online" ? "🟢" : machine.status === "warning" ? "🟡" : "🔴";
        reply = `${icon} *Machine Status: ${machine.kioskId}*\n\n📍 ${machine.name}\n🌡️ Temperature: ${machine.temperature != null ? machine.temperature + "°C" : "N/A"}\n📦 Stock: ${machine.stock} units\n📶 Status: ${machine.status}\n⏱️ Last ping: ${new Date(machine.lastPing).toLocaleTimeString("en-HK")}\n${machine.issues.length ? "⚠️ Issues: " + machine.issues.join(", ") : ""}`;
      } else {
        reply = `❌ Machine ID *${kioskId}* not found. Try: status HHM001`;
      }
    }
    // ── Card lookup ─────────────────────────────────────────────────────────
    else if (/^card\s+[\d()]+/i.test(msg)) {
      const cardNo = extractCardNumber(msg.split(/\s+/).slice(1).join(" "));
      if (cardNo) {
        const result = db.lookupCard(cardNo);
        reply = result.found
          ? `✅ *Card Found*\n\nName: ${result.nameEn} ${result.name}\nFlat: ${result.flat}\nSite: ${result.site}\nQuota: ${result.dailyQuota}/day\nStatus: ${result.status}`
          : `❌ Card *${cardNo}* not found in the system.`;
      }
    }
    // ── Site selection ──────────────────────────────────────────────────────
    else if (!session.site) {
      if (msg === "1") {
        session.site = "ivm";
        reply = lang === "zh"
          ? `✅ 已選擇：*${SITE_NAMES.ivm}*\n\n請問有甚麼技術問題？（如：機器死機、網絡問題、QR code 掃唔到等）\n\n回覆 *menu* 返回主選單。`
          : `✅ Selected: *${SITE_NAMES.ivm}*\n\nWhat's the issue? (e.g. machine hung, network error, QR scanner, temperature alarm)\n\nReply *menu* for the main menu.`;
      } else if (msg === "2") {
        session.site = "hunghom";
        reply = `✅ 已選擇 / Selected: *${SITE_NAMES.hunghom}*\n\n有咩問題需要幫忙？（如：八達通唔識別、機器冇反應、配額問題等）\nWhat's the issue? (e.g. Octopus card error, machine unresponsive, quota issue)\n\n回覆 *menu* / Reply *menu* for main menu.`;
      } else if (msg === "3") {
        session.site = "concordia";
        reply = `✅ 已選擇 / Selected: *${SITE_NAMES.concordia}*\n\n有咩問題需要幫忙？（如：八達通唔識別、機器冇反應、配額問題等）\nWhat's the issue? (e.g. Octopus card error, machine unresponsive, quota issue)\n\n回覆 *menu* / Reply *menu* for main menu.`;
      } else {
        reply = WELCOME;
      }
    }
    // ── Active playbook ─────────────────────────────────────────────────────
    else if (session.playbook) {
      reply = await continuePlaybook(phone, msg, session);
    }
    // ── Detect new playbook trigger ─────────────────────────────────────────
    else {
      const pb = detectPlaybook(msg);
      if (pb) {
        reply = startPlaybook(phone, pb, lang);
      } else {
        // Fall through to Claude FAQ
        reply = await askClaude(session, msg);
      }
    }
  } catch (err) {
    console.error("Webhook error:", err.message);
    reply = lang === "zh"
      ? "抱歉，系統暫時出現問題，請稍後再試或回覆 *escalate* 聯絡真人。"
      : "Sorry, a system error occurred. Please try again or reply *escalate* for human support.";
  }

  store.logMessage(phone, name, "bot", reply, session.site);
  twiml.message(reply);
  res.type("text/xml").send(twiml.toString());
});

module.exports = router;
