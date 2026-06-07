
const express = require('express');
const app = express();
const items = require('./db.json');

app.get('/api/items', (req, res) => {
  const search = req.query.q?.toLowerCase() || '';

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(search)
  );

  res.json(filtered);
});

app.listen(3000, () => console.log('API running'));
