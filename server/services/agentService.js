const { callLLM } = require("./llmService");
const { addMessage, getHistory } = require("./memoryService");
const { getDocument } = require("./ragService");

async function runAgentWorkflow(topic) {

  addMessage("user", topic);

  const history = getHistory();
  const documentContext = getDocument();

  // Step 1 — Planner with context awareness
  const plannerPrompt = [
    {
      role: "system",
      content: `
You are a research planner agent.
Use conversation history to resolve references like "this".
If ambiguous, ask for clarification instead of assuming.
`
    },
    ...history,
    {
      role: "user",
      content: `
Topic: ${topic}

Document Context:
${documentContext}

Break into 5 research sub-questions.
`
    }
  ];

  const plan = await callLLM(plannerPrompt);
  addMessage("assistant", plan);

  // Step 2 — Research
  const research = await callLLM([
    { role: "system", content: "You are a research analyst." },
    { role: "user", content: plan }
  ]);

  // Step 3 — Synthesizer
  const finalReport = await callLLM([
    { role: "system", content: "You are a report synthesizer." },
    { role: "user", content: research }
  ]);

  return {
    planner: plan,
    researcher: research,
    synthesizer: finalReport,
  };
}

module.exports = { runAgentWorkflow };