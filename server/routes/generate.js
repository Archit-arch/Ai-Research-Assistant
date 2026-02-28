const express = require("express");
const { runAgentWorkflow } = require("../services/agentService");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { topic } = req.body;
    const result = await runAgentWorkflow(topic);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;