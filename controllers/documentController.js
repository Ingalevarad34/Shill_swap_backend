// Updated backend/controllers/documentController.js
const SharedDocument = require('../models/SharedDocument');

exports.shareDocument = async (req, res) => {
  const { fromUid, toUid } = req.body;
  const file = req.file;

  if (!fromUid || !toUid || !file) {
    return res.status(400).json({ error: 'Missing required fields or file' });
  }

  try {
    // Generate accessible URL for the file
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;

    const doc = new SharedDocument({
      fromUid,
      toUid,
      fileName: file.originalname,
      fileUrl,
    });

    await doc.save();

    res.status(201).json({ success: true, document: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save document' });
  }
};

// getReceivedDocuments and getSentDocuments remain the same
exports.getReceivedDocuments = async (req, res) => {
  const { userUid } = req.params;

  try {
    const docs = await SharedDocument.find({ toUid: userUid }).sort({ timestamp: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
};

exports.getSentDocuments = async (req, res) => {
  const { userUid } = req.params;

  try {
    const docs = await SharedDocument.find({ fromUid: userUid }).sort({ timestamp: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
};