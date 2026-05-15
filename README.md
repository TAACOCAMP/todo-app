# Simple Todo App

A clean, responsive, and interactive Todo application built with **HTML**, **CSS**, and **Vanilla JavaScript**.  
This project focuses on task management, DOM manipulation, local storage persistence, filtering functionality, and dynamic UI updates.

---

## Overview

This Todo App allows users to:

- Add new tasks
- Mark tasks as completed
- Edit existing tasks
- Delete tasks
- Filter todos by:
  - All
  - Active
  - Completed
- Clear all completed tasks
- Persist tasks using Local Storage
- Track remaining active tasks dynamically

The application is designed with a minimal and modern user interface while maintaining a smooth user experience across devices.

---

## Screenshot

![Todo App Screenshot](./Screenshot%20from%202026-05-15%2018-51-40.png)

---

## Links

- Live Site URL: https://taacocamp.github.io/todo-app/  
- GitHub Repository: https://github.com/taacocamp/todo-app  

---

# Built With

- Semantic HTML5
- CSS3
- Flexbox
- Vanilla JavaScript
- Local Storage API
- Mobile-first workflow

---

# Features

## Task Management

- Create new todos instantly
- Edit tasks with double-click
- Delete tasks individually
- Mark tasks as completed

---

## Filtering System

Users can filter tasks based on their status:

- All Tasks
- Active Tasks
- Completed Tasks

---

## Local Storage Persistence

Todos remain saved even after refreshing or closing the browser.

```js
localStorage.setItem("todos", JSON.stringify(todos));