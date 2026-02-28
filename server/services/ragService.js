let documentContext = "";

function setDocument(text) {
  documentContext = text.slice(0, 5000); // limit tokens
}

function getDocument() {
  return documentContext;
}

module.exports = {
  setDocument,
  getDocument,
};