const express = require("express");
const { nanoid } = require("nanoid");
const Link = require("../models/Link");
const router = express.Router();


router.post("/shorten", async (req, res) => {
  const { longUrl } = req.body;
  const shortId = nanoid(6);

  const newLink = new Link({ longUrl, shortId });
  await newLink.save();

  res.json({
    shortUrl: `${process.env.BASE_URL}/${shortId}`
  });
});


router.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;
  const link = await Link.findOne({ shortId });

  if (!link) return res.status(404).send("URL not found");

  link.clicks += 1;
  await link.save();

  res.redirect(link.longUrl);
});


router.get("/", async (req, res) => {
  const links = await Link.find();
  res.json(links);
});

router.delete("/delete/:id", async (req, res) => {
  await Link.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;