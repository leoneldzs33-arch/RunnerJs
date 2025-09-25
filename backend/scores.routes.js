const fs = require('fs');
const express = require('express');

function sanitizeName(name) {
  if (typeof name !== 'string') return 'Anónimo';
  return name.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24) || 'Anónimo';
}

module.exports = function(DATA_FILE) {
  const router = express.Router();

  function readScores() {
    try {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function writeScores(scores) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(scores, null, 2), 'utf8');
  }

  router.get('/', (req, res) => {
    const limit = Math.max(1, Math.min(parseInt(req.query.limit || '20', 10) || 20, 100));
    const scores = readScores()
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.level !== a.level) return b.level - a.level;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      })
      .slice(0, limit);
    res.json(scores);
  });

  router.post('/', (req, res) => {
    const { name, score, level } = req.body || {};
    const cleanName = sanitizeName(name);
    const s = Number(score);
    const lv = Number.isInteger(level) ? level : parseInt(level, 10);

    if (!Number.isFinite(s) || s < 0) {
      return res.status(400).json({ error: 'score debe ser un número >= 0' });
    }
    if (!Number.isInteger(lv) || lv < 1) {
      return res.status(400).json({ error: 'level debe ser un entero >= 1' });
    }

    const entry = { name: cleanName, score: Math.round(s), level: lv, date: new Date().toISOString() };
    const existing = readScores();
    existing.push(entry);

    const trimmed = existing
      .sort((a, b) => (b.score - a.score) || (b.level - a.level) || (new Date(a.date) - new Date(b.date)))
      .slice(0, 1000);

    writeScores(trimmed);
    res.status(201).json(entry);
  });

  return router;
};
