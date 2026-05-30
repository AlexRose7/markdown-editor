# Markdown Live Editor
[![Maintainability](https://qlty.sh/gh/AlexRose7/projects/markdown-editor/maintainability.svg)](https://qlty.sh/gh/AlexRose7/projects/markdown-editor)

Markdown Live Editor — это веб-приложение для редактирования Markdown с живым превью в реальном времени.
Пользователь печатает текст в формате Markdown, а рядом мгновенно отображается отформатированный результат. При открытии нескольких вкладок все изменения синхронизируются между ними в реальном времени.

## Функциональность

- редактирование текста в формате Markdown
- живое превью с мгновенным обновлением
- real-time синхронизация между несколькими вкладками
- поддержка заголовков, списков, жирного/курсива, цитат, кода и таблиц
- индикатор состояния соединения
- сохранение текста на сервере между сессиями

## Стек

### Backend

- Node.js
- Express
- Socket.io

### Frontend

- HTML
- CSS
- JavaScript (Vanilla)

### Библиотеки

- marked.js — конвертация Markdown в HTML

## Запуск проекта локально

Установка зависимостей и запуск проекта:

```
npm install
node server.js
```

После запуска открыть в браузере:

```
http://localhost:3000
```

Чтобы увидеть real-time синхронизацию — открыть страницу в двух вкладках одновременно.

## Выбранный проект из каталога

Ссылка на проект из каталога: [JavaScript/Build a real-time Markdown Editor with NodeJS](https://github.com/practical-tutorials/project-based-learning?tab=readme-ov-file#javascript)

## Автор

Aleksandre Vardosanidze

Проект выполнен в рамках учебной практики.
