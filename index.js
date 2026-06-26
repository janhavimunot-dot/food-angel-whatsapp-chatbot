require("dotenv").config();
const express  = require("express");
const path     = require("path");

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/webhook",  require("./routes/webhook"));
app.use("/api",      require("./routes/dashboard"));

// Dashboard root
app.get("/", (_, res) => res.sendFile(path.join(__dirname, "public", "dashboard.html")));

// Health check
app.get("/health", (_, res) => res.json({ status: "ok", service: "Food Angel WhatsApp Chatbot", ts: new Date().toISOString() }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Food Angel chatbot running on http://localhost:${PORT}`));
