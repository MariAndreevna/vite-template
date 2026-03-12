# Frontend Template

Шаблон для фронтенд-проектов на **React + TypeScript + SCSS**, собирается через **Vite**.

## Требования

- Node.js `^22.18 || ^24.11`
- Git

## Установка и запуск

```shell
git clone <url>
npm ci
npm start
```

## Команды

| Команда | Что делает |
|---|---|
| `npm start` | Dev-сервер с HMR на `localhost:5173` |
| `npm run build` | Typecheck + продакшен-сборка в `dist/` |
| `npm run preview` | Посмотреть прод-сборку локально |
| `npm run typecheck` | Проверка типов без сборки |
| `npm run lint` | Все линтеры разом |
| `npm run optimize` | Оптимизация всех картинок из `raw/` |

### Линтеры по отдельности

```shell
npm run lint:spaces    # editorconfig
npm run lint:markup    # W3C-валидатор
npm run lint:html      # linthtml
npm run lint:bem       # БЭМ в разметке
npm run lint:styles    # stylelint (SCSS)
npm run lint:scripts   # eslint (TS/TSX)
```

## Структура проекта

```
├── raw/                        # «Сырые» файлы — игнорируются гитом
│   ├── icons/                  # Оригиналы SVG-иконок
│   └── images/                 # Оригиналы растровых изображений (@2x)
├── scripts/                    # Node-скрипты для оптимизации изображений
│   ├── optimize-raster.js      # raw/images/ → source/images/ (@1x, @2x, .webp)
│   └── optimize-vector.js      # raw/**/*.svg → source/ (svgo)
├── source/                     # Исходники
│   ├── favicons/               # Фавиконки (кроме favicon.ico)
│   ├── fonts/                  # Шрифты (.woff2, .woff)
│   ├── icons/                  # Оптимизированные SVG для спрайта
│   ├── images/                 # Оптимизированные растровые изображения
│   ├── scripts/                # TypeScript + React
│   │   ├── components/         # React-компоненты
│   │   ├── vite-env.d.ts       # Типы Vite (import.meta.env и др.)
│   │   └── index.tsx           # Точка входа — монтирует App в #root
│   ├── styles/                 # SCSS
│   │   ├── blocks/             # Стили БЭМ-блоков
│   │   ├── common/             # Шрифты, глобальные стили, переменные
│   │   └── styles.scss         # Главный файл с импортами
│   ├── vendor/                 # Сторонние библиотеки без npm
│   └── index.html              # HTML-оболочка (корень Vite)
├── .eslintrc                   # ESLint: TypeScript + React + htmlacademy
├── .stylelintrc                # Stylelint
├── .linthtmlrc                 # LintHTML
├── .editorconfig               # Форматирование
├── tsconfig.json               # TypeScript
├── vite.config.ts              # Конфигурация Vite
└── package.json                # Зависимости и скрипты
```

## Работа с изображениями

**Растр** — кладёшь в `raw/images/` с двойной плотностью (`@2x`), запускаешь:
```shell
npm run optimize:raster
```
Появятся `@1x` и `@2x` в `.png`/`.jpg` и `.webp` в `source/images/`. Их коммитишь.

**SVG-иконки для спрайта** — кладёшь в `raw/icons/`, запускаешь:
```shell
npm run optimize:vector
```
Оптимизированные SVG появятся в `source/icons/`. При сборке из них автоматически создаётся спрайт через `vite-plugin-svg-sprite`.

## Алиасы для импортов

```ts
import Component from '@/components/Component';   // → source/scripts/
import '@styles/styles.scss';                      // → source/styles/
```
