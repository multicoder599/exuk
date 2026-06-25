require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '254706788888';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname)));

// ---------- PRODUCT DATA ----------
const products = [
  { id:1, name:'AirPods 4', category:'accessories', price:27000, oldPrice:null, image:'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80', stock:true, badge:null },
  { id:2, name:'AirPods 4 ANC', category:'accessories', price:33000, oldPrice:null, image:'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80', stock:true, badge:null },
  { id:3, name:'AirPods Max', category:'accessories', price:80000, oldPrice:null, image:'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=600&q=80', stock:true, badge:null },
  { id:4, name:'AirPods Pro 2', category:'accessories', price:35000, oldPrice:null, image:'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80', stock:true, badge:null },
  { id:5, name:'Apple 20W USB-C Adapter', category:'accessories', price:4500, oldPrice:null, image:'https://images.unsplash.com/photo-1583863788434-e58a63830c0e?w=600&q=80', stock:true, badge:null },
  { id:10, name:'iPhone 17 Pro', category:'iphone', price:165000, oldPrice:null, image:'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=600&q=80', stock:true, badge:'-20%', variants:['1TB','256GB','512GB'] },
  { id:11, name:'iPhone 16 Plus New', category:'iphone', price:125000, oldPrice:156000, image:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80', stock:true, badge:'-20%', variants:['128GB','256GB','512GB'] },
  { id:12, name:'iPhone 15 Pro Max Boxed Refurbished', category:'iphone', price:115000, oldPrice:143750, image:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80', stock:true, badge:'-20%', variants:['256GB'] },
  { id:13, name:'iPhone 15 Pro New', category:'iphone', price:130000, oldPrice:null, image:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80', stock:true, badge:null, variants:['128GB','256GB'] },
  { id:14, name:'iPhone 15 New', category:'iphone', price:90000, oldPrice:null, image:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80', stock:true, badge:null, variants:['128GB','256GB'] },
  { id:15, name:'iPhone 14 Pro Max Ex-UK', category:'iphone', price:80000, oldPrice:100000, image:'https://images.unsplash.com/photo-1678685888221-cda773a3dcd8?w=600&q=80', stock:true, badge:'-20%', variants:['128GB','256GB'] },
  { id:16, name:'iPhone 13 Pro Ex-UK', category:'iphone', price:60000, oldPrice:75000, image:'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&q=80', stock:true, badge:'-20%', variants:['128GB','256GB'] },
  { id:17, name:'iPhone 13 Pro Boxed Refurbished', category:'iphone', price:70000, oldPrice:87500, image:'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&q=80', stock:true, badge:'-20%', variants:['256GB'] },
  { id:18, name:'iPhone 12 Boxed Refurbished', category:'iphone', price:50000, oldPrice:62500, image:'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600&q=80', stock:true, badge:'-20%', variants:['128GB'] },
  { id:19, name:'iPhone XS Ex-UK', category:'iphone', price:25000, oldPrice:31250, image:'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&q=80', stock:true, badge:'-20%', variants:['256GB'] },
  { id:30, name:'iPad 10th Gen', category:'ipad', price:75000, oldPrice:null, image:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80', stock:true, badge:null, variants:['64GB','256GB'] },
  { id:31, name:'iPad 11th Gen', category:'ipad', price:85000, oldPrice:null, image:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80', stock:true, badge:null, variants:['128GB','256GB'] },
  { id:32, name:'iPad Air M3 13 inch', category:'ipad', price:175000, oldPrice:null, image:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80', stock:true, badge:null, variants:['256GB'] },
  { id:33, name:'iPad Pro M4 11 inch', category:'ipad', price:155000, oldPrice:null, image:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80', stock:true, badge:null, variants:['256GB','512GB','1TB'] },
  { id:34, name:'iPad Pro M4 13 inch', category:'ipad', price:184000, oldPrice:null, image:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80', stock:true, badge:null, variants:['256GB','512GB','1TB'] },
  { id:50, name:'MacBook Air M1 13.3\"', category:'mac', price:119000, oldPrice:null, image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=600&q=80', stock:true, badge:null },
  { id:51, name:'MacBook Air M2 13.6\"', category:'mac', price:165000, oldPrice:null, image:'https://images.unsplash.com/photo-1611181348743-24c9293d097a?w=600&q=80', stock:true, badge:null, variants:['256GB','512GB'] },
  { id:52, name:'MacBook Air M2 15\"', category:'mac', price:185000, oldPrice:null, image:'https://images.unsplash.com/photo-1611181348743-24c9293d097a?w=600&q=80', stock:true, badge:null, variants:['256GB','512GB'] },
  { id:53, name:'MacBook Air M3 13.6\" 8GB', category:'mac', price:175000, oldPrice:null, image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=600&q=80', stock:true, badge:null, variants:['256GB','512GB'] },
  { id:54, name:'MacBook Air M3 13.6\" 16GB', category:'mac', price:250000, oldPrice:null, image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=600&q=80', stock:true, badge:null },
  { id:55, name:'MacBook Air M3 15\" 16GB', category:'mac', price:290000, oldPrice:null, image:'https://images.unsplash.com/photo-1611181348743-24c9293d097a?w=600&q=80', stock:true, badge:null },
  { id:56, name:'MacBook Air M4 13\" 16GB', category:'mac', price:170000, oldPrice:null, image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=600&q=80', stock:true, badge:null, variants:['256GB','512GB'] },
  { id:57, name:'MacBook Air M4 15\" 16GB', category:'mac', price:233000, oldPrice:null, image:'https://images.unsplash.com/photo-1611181348743-24c9293d097a?w=600&q=80', stock:true, badge:null },
  { id:58, name:'MacBook Air M4 15\" 24GB', category:'mac', price:265000, oldPrice:null, image:'https://images.unsplash.com/photo-1611181348743-24c9293d097a?w=600&q=80', stock:true, badge:null },
  { id:70, name:'Apple Watch Series 9', category:'watch', price:45000, oldPrice:null, image:'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80', stock:true, badge:null },
  { id:71, name:'Apple Watch Ultra 2', category:'watch', price:95000, oldPrice:null, image:'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80', stock:true, badge:null }
];

// ---------- ROUTES ----------

// Config (WhatsApp number for frontend)
app.get('/api/config', (req, res) => {
  res.json({ whatsappNumber: WHATSAPP_NUMBER, siteName: 'ExUK Sourcing Hub' });
});

// All products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Products by category
app.get('/api/products/:category', (req, res) => {
  const cat = req.params.category.toLowerCase();
  const filtered = products.filter(p => p.category === cat);
  res.json(filtered);
});

// Single product
app.get('/api/product/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Contact / Lead form (stores to memory or extend to DB)
const leads = [];
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone required' });
  leads.push({ name, email, phone, message, date: new Date().toISOString() });
  res.json({ success: true, message: 'Received. We will contact you shortly.' });
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// Fallback to index.html for SPA behavior
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start
app.listen(PORT, () => {
  console.log(`ExUK Sourcing Hub server running on port ${PORT}`);
  console.log(`WhatsApp checkout: ${WHATSAPP_NUMBER}`);
});