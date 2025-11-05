
const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { Artisan } = require('../models');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

router.post('/', async (req, res) => {
  try {
    const { artisanId, name, email, subject, message } = req.body;
    if (!artisanId || !name || !email || !message) return res.status(400).json({ error: 'Missing fields' });
    const artisan = await Artisan.findByPk(artisanId);
    if (!artisan) return res.status(404).json({ error: 'Artisan not found' });
    // send mail (may fail if SMTP not configured)
    await transporter.sendMail({
      from: `"Site Artisans" <${process.env.SMTP_USER}>`,
      to: artisan.email,
      subject: `[Contact] ${subject || 'Nouveau message'}`,
      text: `Message de ${name} <${email}>:\n\n${message}`
    });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error sending mail' });
  }
});

module.exports = router;
