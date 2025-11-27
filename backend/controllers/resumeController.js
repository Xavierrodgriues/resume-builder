const pdfParseLib = require('pdf-parse');
const mammoth = require('mammoth');
const { parseResumeContent } = require('../src/utils/parser');

const pdfParse = pdfParseLib.default || pdfParseLib;

const readPdfText = async (buffer) => {
  const result = await pdfParse(buffer);
  return result.text || '';
};

const readDocxText = async (buffer) => {
  const result = await mammoth.extractRawText({ buffer });
  return result.value || '';
};

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please provide a PDF or DOCX file.' });
    }

    const { buffer, mimetype, originalname } = req.file;
    let rawText = '';

    if (mimetype === 'application/pdf') {
      rawText = await readPdfText(buffer);
    } else if (
      mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mimetype === 'application/msword'
    ) {
      rawText = await readDocxText(buffer);
    } else {
      return res.status(400).json({ message: 'Unsupported file type.' });
    }

    const parsedResume = parseResumeContent(rawText);

    return res.json({
      filename: originalname,
      parsed: parsedResume,
    });
  } catch (error) {
    console.error('Resume upload failed:', error);
    return res.status(500).json({ message: 'Failed to parse resume. Please try again.' });
  }
};

