# WorkFlow — система заявок (уровень 1)

Первая работающая версия WorkFlow на локальных данных (mock) без backend.

## Возможности

- Nuxt 4 + TypeScript (`<script setup lang="ts">`)
- Общий layout приложения и публичный layout (`/login`)
- Страницы: `/`, `/login`, `/dashboard`, `/requests`, `/requests/:id`, `/profile`
- 14 локальных заявок с timeline и комментариями
- Фильтрация по статусу и приоритету, поиск по номеру/названию
- Переиспользуемые компоненты: `BaseButton`, `BaseBadge`, `BaseInput`, `BaseSelect`, `BaseModal`, `BaseMenu`, `RequestCard`, `RequestRow`, `RequestStatusBadge`, `RequestPriorityBadge` и др.
- Состояния loading / empty / error (mock-сценарий с задержкой 650 мс)
- Навигация с клавиатуры: меню (стрелки/Home/End/Esc), модальные окна (Esc, фокус-ловушка), фильтры
- Адаптивность 360 / 768 / 1280 px

## Запуск

```bash
npm install
npm run dev      # разработка
npm run generate # статическая сборка в .output/public
```

## Публикация на GitHub Pages

```bash
npm run generate
npx gh-pages -d .output/public
# или вручную: опубликовать содержимое .output/public на ветке gh-pages
```

## Демо-доступ

На `/login`: `a.smirnova@company.ru` + любой пароль.