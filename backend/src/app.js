const express = require('express');
const cors = require('cors');
const resumeRoutes = require('../routes/resumeRoutes');

const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.use('/api/resume', resumeRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use((err, req, res, next) => {
  if (err) {
    const status = err.status || 400;
    return res.status(status).json({ message: err.message || 'Unexpected error' });
  }
  return next();
});

module.exports = app;
