require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const methodOverride = require('method-override');
const path = require('path');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Session конфигурациясы
app.use(session({
  secret: process.env.SESSION_SECRET || 'auto-service-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 1 күн
}));

// EJS шаблондар
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MongoDB қосылу
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/auto-service')
  .then(() => console.log('✅ MongoDB қосылды'))
  .catch(err => console.log('❌ MongoDB қатесі:', err));

// Маршруттар
const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

app.use('/', indexRoutes);
app.use('/auth', authRoutes);
app.use('/services', serviceRoutes);

// 404 өңдеу
app.use((req, res) => {
  res.status(404).render('index', { error: 'Бет табылмады' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚗 Автосервис сайты http://localhost:${PORT} мекенжайында іске қосылды`);
});
