const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/products', require('./routes/product'));

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));