const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Қызмет атауы міндетті'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Сипаттама міндетті']
  },
  category: {
    type: String,
    enum: ['Диагностика', 'Двигатель', 'Трансмиссия', 'Тежегіш', 'Электрика', 'Дене жұмысы', 'Майлар', 'Шина'],
    required: true
  },
  price: {
    min: { type: Number, required: true },
    max: { type: Number, required: true }
  },
  duration: {
    type: String,
    default: '1-2 сағат'
  },
  image: {
    type: String,
    default: '/images/default-service.jpg'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', serviceSchema);
