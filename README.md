# Food Angel 惜食堂 — WhatsApp Chatbot

A bilingual (English + Cantonese) WhatsApp support chatbot for Food Angel's frozen meal vending machines. Handles Tier-1 tech support, Octopus card lookups, machine status checks, and auto-escalation — with a real-time staff operations dashboard.

![Dashboard](screenshots/dashboard-top.jpg)

---

## Features

- **3-site support** — IVM Smart Vending, Hung Hom Good Mansion, Concordia Tsat Sing Kong
- **Bilingual NLP** — auto-detects Chinese/Cantonese vs English per message, responds in kind
- **5 troubleshooting playbooks** — Machine Hung, Network Error, Octopus Card Error, QR Scanner, Temperature/Icing
- **Octopus card lookup** — instant DB lookup by card number during card-error flow
- **Machine status checks** — `status HHM001` returns live temp, stock, issues
- **Auto-escalation matrix** — IVM supplier → internal staff → human handoff, with ticket numbers
- **70+ bilingual FAQs** — local keyword fallback search (Claude AI when credits available)
- **Staff dashboard** — live stats, machine grid, escalation tickets, conversation log (auto-refresh 30s)

---

## Quick Start

### 1. Prerequisites

- [Node.js 18+](https://nodejs.org)
- [ngrok account](https://ngrok.com) (free tier is fine)
- [Twilio account](https://twilio.com) with WhatsApp Sandbox enabled
- [Anthropic API key](https://platform.anthropic.com) with credits (optional — bot works without it via local FAQ search)

### 2. Install dependencies

```bash
cd WHatsappchatbot
npm install
```

### 3. Set up credentials

Copy `.env.example` to `.env` and fill in your keys:

```bash
cp .env.example .env
```

```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
PORT=3001
```

**Where to find these:**
| Key | Where to get it |
|-----|----------------|
| `TWILIO_ACCOUNT_SID` | [Twilio Console](https://console.twilio.com) → Account Info |
| `TWILIO_AUTH_TOKEN` | Same page, click "show" |
| `ANTHROPIC_API_KEY` | [Anthropic Console](https://platform.anthropic.com/settings/keys) → API Keys |

### 4. Start the server

```bash
node index.js
```

Server starts at `http://localhost:3001`
Dashboard at `http://localhost:3001`

### 5. Set up ngrok tunnel

In a **separate terminal**:

```bash
ngrok http 3001
```

Copy the `https://xxxx.ngrok-free.app` URL shown.

### 6. Configure Twilio WhatsApp Sandbox

1. Go to [Twilio Console → Messaging → Try it out → Send a WhatsApp message](https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn)
2. Under **Sandbox Settings**, set:
   - **When a message comes in:** `https://YOUR-NGROK-URL/webhook`
   - Method: `HTTP POST`
3. Save.

### 7. Connect your WhatsApp

Send **`join <your-sandbox-code>`** (e.g. `join heavy-onto`) to **+1 415 523 8886** on WhatsApp.

You'll receive a confirmation. Then send `hi` to start the bot.

---

## Usage

### WhatsApp Commands

| Message | What it does |
|---------|-------------|
| `hi` / `hello` / `menu` | Shows the welcome menu |
| `1` / `2` / `3` | Selects IVM / Hung Hom / Concordia |
| `machine hung` | Starts the 4-step machine troubleshooting playbook |
| `network error` | Starts the 3-step network playbook |
| `octopus card error` | Starts the Octopus card error playbook |
| `qr code` | Starts the QR scanner playbook |
| `temperature` | Starts the temperature/icing playbook |
| `status HHM001` | Shows live status of machine HHM001 |
| `card 12345678(9)` | Looks up an Octopus card number |
| `escalate` | Immediately escalates to human support |
| Any question | Answered from FAQ knowledge base |

### Dashboard

Open `http://localhost:3001` in your browser to see:
- Message volume by site (doughnut chart)
- Machine status grid (7 machines with temp/stock/issues)
- Escalation tickets (filterable by open/resolved, click to resolve)
- Recent conversation log (filterable by site)

---

## File Structure

```
WHatsappchatbot/
├── index.js              # Express server entry point
├── faqs.js               # 70+ bilingual FAQ entries (IVM, Hung Hom, Concordia)
├── playbooks.js          # 5 troubleshooting playbooks with bilingual steps
├── store.js              # In-memory sessions + file-persisted logs/tickets
├── db.js                 # Mock Octopus card DB + machine status DB
├── escalation.js         # Ticket creation and escalation routing
├── routes/
│   ├── webhook.js        # WhatsApp webhook handler (all intent logic)
│   └── dashboard.js      # REST API for staff dashboard
├── public/
│   └── dashboard.html    # Staff operations dashboard (Tailwind + Chart.js)
├── data/                 # Auto-created: persisted sessions, logs, tickets
├── screenshots/          # Dashboard screenshots
├── .env.example          # Credential template
└── package.json
```

---

## Customisation

### Adding FAQ entries

Edit `faqs.js` — each site has an `entries` array of `{ q, a }` objects. Add bilingual pairs:

```js
{ q: "Your question here?", a: "Your answer here." }
```

### Adding a new machine

Edit `db.js` → `MACHINES` object:

```js
NEW001: {
  kioskId: "NEW001",
  name: "New Location Block A",
  status: "online",
  temperature: -18,
  stock: 50,
  lastPing: new Date().toISOString(),
  issues: []
}
```

### Adding a new Octopus card

Edit `db.js` → `CARDS` object:

```js
"87654321(2)": { found: true, name: "陳大文", nameEn: "Chan Tai Man", flat: "12A", site: "hunghom", dailyQuota: 1, status: "active" }
```

### Changing escalation contacts

Edit `escalation.js` → `CONTACTS`:

```js
ivm:      { name: "IVM Technologies", phone: process.env.IVM_PHONE      || "+852XXXXXXXX" },
internal: { name: "Food Angel Staff", phone: process.env.INTERNAL_PHONE  || "+852XXXXXXXX" },
human:    { name: "Duty Manager",     phone: process.env.HUMAN_PHONE     || "+852XXXXXXXX" },
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/webhook` | Twilio WhatsApp webhook |
| GET | `/api/stats` | Dashboard statistics |
| GET | `/api/conversations` | Recent conversation log |
| GET | `/api/tickets` | Escalation tickets |
| GET | `/api/machines` | Machine status list |
| POST | `/api/tickets/:id/resolve` | Resolve a ticket |
| GET | `/health` | Health check |

---

## Notes

- **Claude API credits:** If your Anthropic key runs out of credits, FAQ answers fall back to a local keyword search. Top up at [platform.anthropic.com/settings/billing](https://platform.anthropic.com/settings/billing).
- **Data persistence:** Conversations and tickets are saved to `data/` as JSON files and reload on server restart.
- **ngrok URL:** Changes every time you restart ngrok (free tier). Update Twilio webhook each time, or upgrade to ngrok paid for a fixed URL.
- **Port conflict:** If port 3001 is taken, change `PORT=3001` in `.env` and update `.claude/launch.json`.

---

## Tech Stack

- **Backend:** Node.js + Express
- **WhatsApp:** Twilio WhatsApp Sandbox API (TwiML)
- **AI:** Anthropic Claude Haiku (with local keyword fallback)
- **Dashboard:** Vanilla JS + Tailwind CSS CDN + Chart.js CDN
- **Tunnel:** ngrok

---

*Built for Food Angel 惜食堂 — Hong Kong non-profit frozen meal vending service*
