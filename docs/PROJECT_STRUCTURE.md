# Описание структуры проекта

Проект разделён на три слоя. Каждый слой может импортировать только из слоёв, расположенных ниже.

```
app  →  features  →  shared
```

| Слой | Папка | Ответственность | Может импортировать из |
| --- | --- | --- | --- |
| App | `src/app` | Точка сборки приложения: провайдеры, store, маршруты, каркас страниц, связи между модулями | features (через `index.js`), shared |
| Features | `src/features/*` | Бизнес-модули: каждый владеет своим UI, состоянием, логикой и запросами к API | shared, другие модули **только через `index.js`** |
| Shared | `src/shared` | Переиспользуемый код без бизнес-логики | ничего внутри проекта |

---

## `src/app` — слой приложения

| Файл | Ответственность |
| --- | --- |
| `App.jsx` | Корневой компонент. Оборачивает приложение в `Provider` (Redux), `ThemeProvider` (Context) и `BrowserRouter`. |
| `store.js` | Создаёт единый Redux store из reducer'ов, которые экспортируют модули. Подключает listener middleware. |
| `listeners.js` | **Связь между независимыми модулями.** Слушает действия `tasks` и `auth` и отправляет действия `notifications`. |
| `router/AppRouter.jsx` | Список страниц. Закрывает приватные страницы с помощью `RequireAuth`. Дашборд загружается лениво через `React.lazy`. |
| `layout/AppLayout.jsx` | Каркас страницы: боковое меню, шапка и текущая страница (`<Outlet />`). |
| `layout/Sidebar.jsx` | Навигационные ссылки. |
| `layout/Header.jsx` | Размещает части разных модулей: переключатель темы, колокольчик уведомлений (notifications), меню пользователя (auth). |
| `styles/global.css` | Глобальные стили и CSS-переменные для светлой и тёмной темы. |

## `src/features` — бизнес-модули

У каждого модуля одинаковая структура:

| Папка | Слой | Правило |
| --- | --- | --- |
| `api/` | Доступ к данным | Только REST-запросы. Использует `shared/api/httpClient`. Без состояния и без React. |
| `model/` | Бизнес-логика и состояние | Redux slice (состояние + reducer'ы + async thunks), селекторы, хуки модуля, константы. |
| `lib/` | Бизнес-логика | Чистые функции (без React и Redux). |
| `containers/` | Компоненты-контейнеры | Читают store (`useSelector`), отправляют действия (`dispatch`), передают данные и колбэки презентерам. |
| `components/` | Компоненты-презентеры | Только отображают props и вызывают колбэки. Ничего не знают о Redux и API. |
| `index.js` | Публичный API | Единственный файл, который могут импортировать другие модули. |

### `features/auth` — аутентификация, профиль и настройки

| Файл | Ответственность |
| --- | --- |
| `api/authApi.js` | `login(email, password)`, `updateProfile(id, changes)` |
| `model/authSlice.js` | Состояние `{ user, status, error, profileStatus, profileError }`; thunks `login`, `updateProfile`; thunk `logout` |
| `model/session.js` | Сохраняет и загружает вошедшего пользователя в `localStorage` |
| `model/selectors.js` | `selectCurrentUser`, `selectIsAuthenticated` и др. |
| `containers/LoginPageContainer.jsx` | Страница входа; после входа перенаправляет на дашборд |
| `containers/ProfilePageContainer.jsx` | Страница профиля и настроек (Redux + тема из Context) |
| `containers/UserMenuContainer.jsx` | Имя пользователя и кнопка **Log out** в шапке |
| `containers/RequireAuth.jsx` | Защита маршрутов |
| `components/LoginForm.jsx`, `ProfileCard.jsx`, `SettingsCard.jsx`, `UserMenu.jsx` | Презентеры |

### `features/tasks` — управление задачами

| Файл | Ответственность |
| --- | --- |
| `api/tasksApi.js` | `getAll`, `create`, `update`, `remove` |
| `model/tasksSlice.js` | Состояние `{ items, status, error, isSaving, filter }`; thunks `fetchTasks`, `createTask`, `updateTask`, `deleteTask` |
| `model/selectors.js` | `selectVisibleTasks` и `selectTaskCounts` (мемоизированы через `createSelector`) |
| `model/useTasks.js` | **Переиспользуемый хук**: возвращает `{ tasks, status, error, reload }` и загружает задачи при первом использовании |
| `model/constants.js` | Статусы и приоритеты с подписями |
| `containers/TasksPageContainer.jsx` | Страница задач |
| `components/TaskForm.jsx`, `TaskFilters.jsx`, `TaskList.jsx`, `TaskItem.jsx` | Презентеры |

### `features/dashboard` — аналитика и визуализация данных

| Файл | Ответственность |
| --- | --- |
| `lib/calculateStats.js` | Чистая функция: задачи → итоги, процент выполнения, строки для графиков |
| `containers/DashboardPageContainer.jsx` | Использует `useTasks()` из публичного API модуля tasks и `calculateStats()` |
| `components/StatCards.jsx`, `StatusChart.jsx`, `PriorityChart.jsx`, `RecentTasks.jsx` | Презентеры (графики на Recharts) |

У дашборда **нет своего Redux slice**: все его данные вычисляются из задач, поэтому они никогда не расходятся с исходными.

### `features/notifications` — уведомления

| Файл | Ответственность |
| --- | --- |
| `model/notificationsSlice.js` | Состояние `{ items }`; действия `addNotification`, `allMarkedAsRead`, `notificationsCleared` |
| `model/selectors.js` | `selectNotifications`, `selectUnreadCount` |
| `containers/NotificationBellContainer.jsx` | Колокольчик с числом непрочитанных в шапке |
| `containers/NotificationsPageContainer.jsx` | Страница уведомлений |
| `components/NotificationBell.jsx`, `NotificationList.jsx` | Презентеры |

Этот модуль не знает, откуда приходят уведомления. Это решает `app/listeners.js`.

## `src/shared` — переиспользуемый код

| Файл | Ответственность |
| --- | --- |
| `api/httpClient.js` | **Общий сервис.** Единственная обёртка над `fetch()`: базовый URL, JSON, сообщения об ошибках |
| `hooks/useForm.js` | **Переиспользуемый хук** для управляемых форм (вход, профиль, форма задачи) |
| `hooks/useLocalStorage.js` | **Переиспользуемый хук**: `useState`, который сохраняется в `localStorage` |
| `lib/storage.js` | Безопасная обёртка над `localStorage` |
| `lib/formatDate.js` | Форматирование дат |
| `theme/ThemeContext.js`, `ThemeProvider.jsx`, `useTheme.js` | Тема через **Context API** |
| `ui/Button.jsx`, `Card.jsx`, `Loader.jsx`, `ErrorMessage.jsx` | Набор UI-компонентов |
| `ui/AsyncContent.jsx` | Один компонент для состояний **загрузки / ошибки / успеха** любого запроса |

## Остальные файлы

| Файл | Ответственность |
| --- | --- |
| `mock-api/db.json` | Данные тестового REST API (json-server записывает сюда изменения) |
| `mock-api/db.seed.json` | Исходные демо-данные; `npm run reset-db` копирует их обратно |
| `.env.example` | Пример настройки `VITE_API_URL` |
| `eslint.config.js` | Правила проверки качества кода |
| `vite.config.js` | Настройки сборщика |
