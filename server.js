const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = 'mongodb://hariswebxl123_db_user:GEWCYSFvtDa4hygR@ac-qtufooj-shard-00-00.3pgaoan.mongodb.net:27017,ac-qtufooj-shard-00-01.3pgaoan.mongodb.net:27017,ac-qtufooj-shard-00-02.3pgaoan.mongodb.net:27017/urbangroup?ssl=true&authSource=admin&replicaSet=atlas-e5qjc9-shard-0';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected ✅'))
  .catch(err => console.log('DB Error:', err));

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  image: String,
  createdAt: { type: Date, default: Date.now }
});
const Product = mongoose.model('Product', productSchema);

const inquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  category: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});
const Inquiry = mongoose.model('Inquiry', inquirySchema);

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json(newProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/inquiries', async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const newInquiry = new Inquiry(req.body);
    await newInquiry.save();
    res.json(newInquiry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));