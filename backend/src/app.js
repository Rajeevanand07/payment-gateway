const express = require('express');
const cors = require('cors');
const productRouter = require('./routes/product.route');
const paymentRouter = require('./routes/payment.route');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/products', productRouter);
app.use('/api/payments', paymentRouter);

module.exports = app;
