require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Express 5: app.json() встроен
app.use(express.json({ limit: '10mb' }));
app.use(cors({ origin: '*' }));

app.post('/webapp-data', express.json(), (req, res) => {
  console.log('📱 Web App данные:', req.body);
  res.json({ status: 'success', data: req.body });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Backend на порту ${PORT}`);
});
