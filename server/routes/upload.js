const express = require("express");
const multer = require("multer");
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.js");
const { setDocument } = require("../services/ragService");

const router = express.Router();
const upload = multer();

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    let text = "";

    if (req.file.mimetype === "application/pdf") {

      // ✅ FIX HERE
      const uint8Array = new Uint8Array(req.file.buffer);

      const loadingTask = pdfjsLib.getDocument({ data: uint8Array });
      const pdf = await loadingTask.promise;

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        const pageText = content.items.map(item => item.str).join(" ");
        text += pageText + "\n";
      }

      text = text.slice(0, 8000); // token safety

    } else {
      text = req.file.buffer.toString();
    }

    setDocument(text);

    console.log("Extracted preview:", text.slice(0, 200));

    res.json({ message: "Document processed successfully." });

  } catch (err) {
    console.error("PDF Parsing Error:", err);
    res.status(500).json({ error: "Document processing failed." });
  }
});

module.exports = router;