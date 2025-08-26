const mongoose = require('mongoose');

// Yeh database ko bata raha hai ki har URL ke saath kya-kya save karna hai
const urlSchema = new mongoose.Schema({
  longUrl: String,   // Asli lamba URL
  shortCode: String, // Humara banaya chota code
  clicks: Number,      // Kitni baar click hua
});

module.exports = mongoose.model('Url', urlSchema);
