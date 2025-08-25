// --- Kitchen ka saara samaan bula rahe hain ---
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const shortid = require('shortid');
require('dotenv').config(); // Secret file padhne ke liye
const Url = require('./models/Url');

// --- Kitchen ka setup kar rahe hain ---
const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(express.json()); // Taaki waiter jo order laaye, use hum samajh sakein

// --- Storeroom (Database) se connection jod rahe hain ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Kitchen ka storeroom se connection jud gaya!'))
  .catch(err => console.error(err));

// --- RECIPE 1: Naya Short URL banane ki recipe ---
// Jab waiter '/api/shorten' par naya order laaye
app.post('/api/shorten', async (req, res) => {
  const longUrl = req.body.longUrl; // Waiter se lamba URL le liya
  const shortCode = shortid.generate(); // Uske liye ek chota code banaya

  // Nayi dish taiyaar ki
  const newUrl = new Url({
    longUrl: longUrl,
    shortCode: shortCode,
    clicks: 0
  });

  await newUrl.save(); // Dish ko storeroom mein rakh diya
  res.json(newUrl); // Waiter ko taiyaar dish de di
});

// --- RECIPE 2: Short URL se asli URL par bhejne ki recipe ---
// Jab koi customer chota code istemal kare
app.get('/:shortcode', async (req, res) => {
  // Storeroom mein check kiya ki yeh dish hai ya nahi
  const url = await Url.findOne({ shortCode: req.params.shortcode });

  if (url) {
    url.clicks++; // Click count badhaya
    await url.save(); // Update storeroom mein save kiya
    res.redirect(url.longUrl); // Customer ko asli jagah bhej diya
  } else {
    res.send("Aisi koi dish nahi hai!");
  }
});

// --- Kitchen ko chalu kar rahe hain ---
app.listen(PORT, () => console.log(`Kitchen port ${PORT} par chalu ho gaya hai.`));