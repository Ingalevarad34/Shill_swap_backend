const mongoose = require('mongoose');

const sharedDocumentSchema = new mongoose.Schema({
  fromUid: { type: String, required: true },
  toUid: { type: String, required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('SharedDocument', sharedDocumentSchema);