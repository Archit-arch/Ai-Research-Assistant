let conversationHistory = [];

function addMessage(role, content) {
  conversationHistory.push({ role, content });
}

function getHistory() {
  return conversationHistory;
}

function resetMemory() {
  conversationHistory = [];
}

module.exports = {
  addMessage,
  getHistory,
  resetMemory,
};