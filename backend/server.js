
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sequelize } = require('./models');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors({ origin: process.env.FRONT_URL || '*' }));

app.use('/api/categories', require('./routes/categories'));
app.use('/api/artisans', require('./routes/artisans'));
app.use('/api/contact', require('./routes/contact'));
app.use(express.static('public'));


const PORT = process.env.PORT || 4000;
async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB OK');
    app.listen(PORT, () => console.log(`Server listening ${PORT}`));
  } catch (err) {
    console.error('DB error', err);
    process.exit(1);
  }
}
start();
