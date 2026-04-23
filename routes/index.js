const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// Бас бет
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).limit(6);
    const categories = ['Диагностика', 'Двигатель', 'Трансмиссия', 'Тежегіш', 'Электрика', 'Дене жұмысы'];
    res.render('index', {
      services,
      categories,
      user: req.session.user || null,
      error: null,
      success: req.session.success || null
    });
    req.session.success = null;
  } catch (err) {
    res.render('index', { services: [], categories: [], user: null, error: 'Деректер жүктелмеді', success: null });
  }
});

// Жазылу формасы (POST)
router.post('/booking', async (req, res) => {
  const { name, phone, service, date, message } = req.body;
  // Жазылу деректерін өңдеу (нақты жобада DB-ге сақтау)
  req.session.success = `${name} мырза/ханым, жазылуыңыз қабылданды!`;
  res.redirect('/');
});

module.exports = router;
