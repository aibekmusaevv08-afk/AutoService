#!/bin/bash
# ================================================================
# AUTO-SERVICE — Git Тарихы Орнату Скрипті
# Студент: Муратжан Айбек Мусажанулы
# Практикалық жұмыс №1 — Git пайдалану
# ================================================================

echo "🚀 Git репозиторийін орнату басталды..."

# ============================================================
# 1-ҚАДАМ: Git конфигурациясы және репозиторийді инициализациялау
# ============================================================

# 1. Git-ті теңшеу (тек 1 рет орындалады)
git config --global user.name "Муратжан Айбек Мусажанулы"
git config --global user.email "муратжан@student.kz"
git config --global core.editor "code --wait"

# 2. Жоба қалтасына кіру
cd auto-service

# 3. Git репозиторийін инициализациялау
git init

# 4. Конфигурацияны тексеру
git config --list

echo "✅ 1-ҚАДАМ аяқталды: Git конфигурациясы"

# ============================================================
# 2-ҚАДАМ: .gitignore файлын жасау
# ============================================================

# .gitignore жасалды (жоба тамырында)
# Файл мазмұны: node_modules/, .env, .DS_Store, *.log, т.б.

# Тексеру — .gitignore дұрыс жұмыс істей ме:
# git status
# node_modules/ тізімде БОЛМАУЫ керек!

echo "✅ 2-ҚАДАМ аяқталды: .gitignore жасалды"

# ============================================================
# 3-ҚАДАМ: README.md жасау және бірінші commit
# ============================================================

# Барлық файлдарды staging аймағына қос
git add .

# Бірінші commit
git commit -m "feat: initial commit — auto-service жобасы жасалды"

# Commit тарихын тексеру
git log --oneline

echo "✅ 3-ҚАДАМ аяқталды: README.md жазылды, бірінші commit"

# ============================================================
# 4-ҚАДАМ: Кемінде 5 мағыналы commit (Conventional Commits)
# ============================================================

# === Commit 1: Сервер конфигурациясы ===
git add server.js package.json
git commit -m "feat: Express сервері мен MongoDB қосылу конфигурацияланды"

# === Commit 2: Mongoose моделі ===
git add models/
git commit -m "feat: Mongoose моделі мен Schema анықталды"

# === Commit 3: Маршруттар мен CRUD ===
git add routes/
git commit -m "feat: Express маршруттары — GET, POST, DELETE жазылды"

# === Commit 4: EJS үлгілері ===
git add views/
git commit -m "feat: EJS үлгілері — index, add, dashboard беттері жасалды"

# === Commit 5: Аутентификация ===
git add models/User.js routes/authRoutes.js middleware/
git commit -m "feat: bcrypt + express-session тіркелу жүйесі қосылды"

# === Commit 6: Статикалық файлдар ===
git add public/
git commit -m "style: CSS стильдері мен JS файлары қосылды"

# Барлық commit тарихын көру
git log --oneline --graph

echo "✅ 4-ҚАДАМ аяқталды: 6 мағыналы commit жасалды"

# ============================================================
# 5-ҚАДАМ: Branch стратегиясы — 3 жаңа мүмкіндік тармағы
# ============================================================

# ===== feature/filter тармағы =====
git checkout -b feature/filter
# Қызмет фильтрі жасалды (routes/serviceRoutes.js-те фильтр логикасы)
git add .
git commit -m "feat: қызмет фильтрі жасалды"

# main-ге merge ет
git checkout main
git merge feature/filter
git commit -m "merge: feature/filter → main"

# ===== feature/calculator тармағы =====
git checkout -b feature/calculator
# Баға калькуляторы жасалды (public/js/main.js-те calculatePrice())
git add .
git commit -m "feat: баға калькуляторы жасалды"

git checkout main
git merge feature/calculator
git commit -m "merge: feature/calculator → main"

# ===== feature/booking тармағы =====
git checkout -b feature/booking
# Жазылу формасы жасалды (views/index.ejs-те booking-form)
git add .
git commit -m "feat: жазылу формасы жасалды"

git checkout main
git merge feature/booking
git commit -m "merge: feature/booking → main"

# Барлық branch-тарды тексеру
git branch -a

# Толық граф көрінісі
git log --oneline --graph --all

echo "✅ 5-ҚАДАМ аяқталды: 3 feature branch жасалып merge болды"

# ============================================================
# 6-ҚАДАМ: GitHub-қа жүктеу және сақтық нұсқа жасау
# ============================================================

# 1. GitHub-та жаңа репозиторий жасаңыз:
#    github.com → New repository → атауы: auto-service
#    Visibility: Public
#    README: қоспа (бізде бар)

# 2. Remote URL қосу
git remote add origin https://github.com/муратжан/auto-service.git

# 3. main тармағын атау (қажет болса)
git branch -M main

# 4. Барлық тарихты GitHub-қа жүктеу
git push -u origin main

# 5. Барлық branch-тарды жүктеу
git push --all origin

# 6. Жүктелгенін тексеру
git remote -v
git log --oneline -10

# === Жергілікті сақтық архив жасау (GitHub жоқ жағдайда) ===

# Балама: жергілікті архив жасау
git bundle create auto-service-backup.bundle --all

# Архивты тексеру
git bundle verify auto-service-backup.bundle

# Архивтан қалпына келтіру (тексеру үшін)
# git clone auto-service-backup.bundle auto-service-restored

# ZIP архив жасау (қосымша сақтық)
# node_modules жоқ екенін тексер
git archive --format=zip --output=auto-service-v1.0.zip HEAD

echo "✅ 6-ҚАДАМ аяқталды: GitHub-қа жүктелді немесе bundle архив жасалды"
echo ""
echo "🎉 БАРЛЫҚ ҚАДАМДАР АЯҚТАЛДЫ!"
echo "📋 Тапсыру тәртібі:"
echo "   1. GitHub репозиторий URL: https://github.com/муратжан/auto-service"
echo "   2. немесе: auto-service-backup.bundle + auto-service-v1.0.zip файлдарын мұғалімге тапсыр"
echo "   3. git log --oneline --graph --all скриншотын тапсыр"
