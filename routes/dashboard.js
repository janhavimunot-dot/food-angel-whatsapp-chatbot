const router = require("express").Router();
const store  = require("../store");
const db     = require("../db");

router.get("/stats",         (req, res) => res.json(store.getStats()));
router.get("/conversations", (req, res) => res.json(store.getMessages(100)));
router.get("/tickets",       (req, res) => res.json(store.getTickets()));
router.get("/machines",      (req, res) => res.json(db.getAllMachines()));

router.post("/tickets/:id/resolve", (req, res) => {
  const ticket = store.resolveTicket(req.params.id, req.body.notes || "");
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.json(ticket);
});

module.exports = router;
