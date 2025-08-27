const express = require('express');
const app = express();
app.use(express.json());

app.post('/webapp-data', (req, res) => {
  console.log('Данные из Web App:', req.body);
  // Обработка данных (например, сохранение в БД)
  res.status(200).send({ status: 'received' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
