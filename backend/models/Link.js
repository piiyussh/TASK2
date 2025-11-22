const mongoose = require("mongoose");

const linkSchema = new mongoose.Schema({
  longUrl: String,
  shortId: String,
  clicks: { type: Number, default: 0 }
});

module.exports = mongoose.model("Link", linkSchema);