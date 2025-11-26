# React To Do List

A simple and beautiful to-do list application built with React, Vite, and modern web technologies.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Persistent storage (localStorage)
- ✅ Task counter
- ✅ Modern, responsive UI
- ✅ Component-based React architecture

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## Project Structure

```
To Do list/
├── src/
│   ├── components/
│   │   ├── TodoInput.jsx    # Input component for adding todos
│   │   ├── TodoList.jsx     # List container component
│   │   ├── TodoItem.jsx     # Individual todo item component
│   │   └── Stats.jsx        # Statistics display component
│   ├── App.jsx              # Main app component
│   ├── App.css              # App-specific styles
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## How to Use

1. Type a task in the input field
2. Click "Add" or press Enter to add the task
3. Click the checkbox to mark a task as complete
4. Click "Delete" to remove a task

Your tasks are automatically saved to localStorage, so they'll persist between browser sessions.

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling
