const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

// Тіркелу беті
router.get('/register', (req, res) => {
  res.render('auth/register', { errors: [], user: null });
});

// Тіркелу (POST)
router.post('/register', [
  body('name').trim().isLength({ min: 2 }).withMessage('Аты кемінде 2 символ'),
  body('email').isEmail().withMessage('Email дұрыс емес'),
  body('password').isLength({ min: 6 }).withMessage('Пароль кемінде 6 символ'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('auth/register', { errors: errors.array(), user: null });
  }

  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('auth/register', {
        errors: [{ msg: 'Бұл email тіркелген' }],
        user: null
      });
    }

    const user = new User({ name, email, password });
    await user.save();

    req.session.userId = user._id;
    req.session.user = { name: user.name, email: user.email };
    req.session.role = user.role;

    res.redirect('/dashboard');
  } catch (err) {
    res.render('auth/register', { errors: [{ msg: 'Қате орын алды' }], user: null });
  }
});

// Кіру беті
router.get('/login', (req, res) => {
  res.render('auth/login', { errors: [], user: null });
});

// Кіру (POST) — bcrypt + express-session тіркелу жүйесі қосылды
router.post('/login', [
  body('email').isEmail().withMessage('Email дұрыс емес'),
  body('password').notEmpty().withMessage('Пароль міндетті'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('auth/login', { errors: errors.array(), user: null });
  }

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.render('auth/login', {
        errors: [{ msg: 'Email немесе пароль қате' }],
        user: null
      });
    }

    req.session.userId = user._id;
    req.session.user = { name: user.name, email: user.email };
    req.session.role = user.role;

    res.redirect('/dashboard');
  } catch (err) {
    res.render('auth/login', { errors: [{ msg: 'Қате орын алды' }], user: null });
  }
});

// Шығу
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;
