# WorkFlow — система заявок (уровень 2: API + устойчивый интерфейс)

Приложение построено на Nuxt 4 + TypeScript. Уровень 2 подключает данные через API-слой
(`/api/requests`, `/api/users`, `/api/customers`, `/api/categories`), синхронизирует фильтры
с URL и обрабатывает loading / empty / error состояния (включая HTTP 429 и 500 с повтором).

## Возможности

### Уровень 1
- Общий layout приложения и публичный layout (`/login`)
- Страницы: `/`, `/login`, `/dashboard`, `/requests`, `/requests/:id`, `/profile`
- 14 локальных заявок с timeline и комментариями
- Переиспользуемые компоненты: `BaseButton`, `BaseBadge`, `BaseInput`, `BaseSelect`, `BaseModal`, `BaseMenu`, `RequestCard`, `RequestRow` и др.
- Клавиатурная навигация: меню (стрелки/Home/End/Esc), модальные окна (Esc, фокус-ловушка)
- Адаптивность 360 / 768 / 1280 px

### Уровень 2
- Серверные API-маршруты в `server/api/`: `requests`, `users`, `customers`, `categories`
- Модели API описаны TypeScript-типами (`shared/types/api.ts`, без `any` в ответах)
- Единое место преобразования API → UI: `app/utils/mappers.ts`
- `useFetch`/`useAsyncData` для списка (`app/composables/useRequestList.ts`) и детали (`app/composables/useRequestDetail.ts`)
- Поиск, фильтрация, сортировка и пагинация через query-параметры URL
- Debounce поиска (`app/composables/useDebounce.ts`, 400 мс)
- Восстановление состояния по прямой ссылке (query-параметры)
- Skeleton loading (`StateSkeleton`), empty state (`StateEmpty`), error state (`StateError`)
- Обработка HTTP 429 и 500 с понятным сообщением и повторной попыткой («Повторить запрос»)
- Устойчивое отображение при отсутствии необязательных полей (fallback-значения в карточках/строках)
- Симуляция ошибок: панель «Тест ошибок» (HTTP 429 / HTTP 500) на странице `/requests`

## Запуск (dev с настоящим API)

```bash
npm install
npm run dev        # http://localhost:3000 — серверные API доступны
```

## Сборка для GitHub Pages (static)

```bash
$env:NUXT_APP_BASE_URL = "/workflow-app/"
$env:NUXT_PUBLIC_API_MODE = "static"   # клиент использует локальные данные вместо /api
npm run generate                        # статика в .output/public
# опубликовать содержимое .output/public на ветке gh-pages
```

В static-режиме (`NUXT_PUBLIC_API_MODE=static`) клиент не ходит в `/api/...` (их нет на статическом
хостинге), а использует те же данные и логику фильтрации из `shared/` — интерфейс остаётся
полностью рабочим, включая фильтры, пагинацию, сортировку и детали.

## Тестирование состояний

На странице `/requests` есть панель «Тест ошибок»:
- **HTTP 429** — показывает error state «Слишком много запросов», кнопка «Повторить запрос»
- **HTTP 500** — показывает error state «Внутренняя ошибка сервера»
- Поиск несуществующего текста — empty state
- Смена фильтров/страниц — skeleton loading и синхронизация URL

## Демо-доступ

На `/login`: `a.smirnova@company.ru` + любой пароль.