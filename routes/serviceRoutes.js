const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// Express маршруттары — GET, POST, DELETE жазылды

// Барлық қызметтер — қызмет фильтрі жасалды
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    let filter = { isActive: true };

    if (category && category !== 'all') {
      filter.category = category;
    }
    if (minPrice) {
      filter['price.min'] = { $gte: parseInt(minPrice) };
    }
    if (maxPrice) {
      filter['price.max'] = { $lte: parseInt(maxPrice) };
    }

    const services = await Service.find(filter).sort({ createdAt: -1 });
    const categories = ['Диагностика', 'Двигатель', 'Трансмиссия', 'Тежегіш', 'Электрика', 'Дене жұмысы', 'Майлар', 'Шина'];

    res.render('services/list', {
      services,
      categories,
      currentCategory: category || 'all',
      user: req.session.user || null
    });
  } catch (err) {
    res.redirect('/');
  }
});

// Жаңа қызмет қосу формасы
router.get('/add', isAuthenticated, isAdmin, (req, res) => {
  const categories = ['Диагностика', 'Двигатель', 'Трансмиссия', 'Тежегіш', 'Электрика', 'Дене жұмысы', 'Майлар', 'Шина'];
  res.render('services/add', { categories, user: req.session.user, errors: [] });
});

// Жаңа қызмет қосу (POST)
router.post('/add', isAuthenticated, isAdmin, async (req, res) => {
  try {
    const { title, description, category, priceMin, priceMax, duration } = req.body;
    const service = new Service({
      title,
      description,
      category,
      price: { min: parseInt(priceMin), max: parseInt(priceMax) },
      duration
    });
    await service.save();
    res.redirect('/services');
  } catch (err) {
    res.redirect('/services/add');
  }
});

// Қызметті жою (DELETE)
router.delete('/:id', isAuthenticated, isAdmin, async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.redirect('/services');
  } catch (err) {
    res.redirect('/services');
  }
});

// Dashboard беті
router.get('/dashboard', isAuthenticated, async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.render('dashboard', { services, user: req.session.user });
  } catch (err) {
    res.redirect('/');
  }
});

module.exports = router;
