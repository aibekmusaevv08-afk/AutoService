# Автосервис сайты — auto-service

## Жоба туралы
Бұл жоба "Автосервис сайты" веб-қосымшасы.
Node.js + Express + MongoDB технологияларымен жасалған.

## Технологиялар
- **Backend:** Node.js + Express.js
- **Дереккор:** MongoDB + Mongoose
- **Шаблондар:** EJS
- **Аутентификация:** bcrypt + express-session
- **Валидация:** express-validator

## Орнату
```bash
git clone https://github.com/муратжан/auto-service.git
cd auto-service
npm install
npm run dev
```

## Орта айнымалылары (.env)
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/auto-service
SESSION_SECRET=your-secret-key
```

## Жоба құрылымы
```
auto-service/
├── server.js          # Негізгі сервер файлы
├── package.json       # Тәуелділіктер
├── .env               # Орта айнымалылары
├── .gitignore         # Git-тен жасыру
├── models/            # Mongoose модельдері
│   ├── User.js
│   └── Service.js
├── routes/            # Express маршруттары
│   ├── index.js
│   ├── authRoutes.js
│   └── serviceRoutes.js
├── middleware/        # Аутентификация middleware
│   └── auth.js
├── views/             # EJS үлгілері
│   ├── index.ejs
│   ├── add.ejs
│   └── dashboard.ejs
└── public/            # Статикалық файлдар
    ├── css/style.css
    └── js/main.js
```

## Мүмкіндіктер
- Қызметтерді көру (фильтр бар)
- Баға калькуляторы
- Жазылу формасы
- Пайдаланушы тіркелуі / кіруі
- Басқару панелі (dashboard)

## Автор
**Муратжан Айбек Мусажанулы**
Email: муратжан@student.kz
