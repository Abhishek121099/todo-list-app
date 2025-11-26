# React Todo List App

A modern, feature-rich Todo List application built with React and Vite.

## Features

- ✅ **Add/Edit/Delete Todos** - Create and manage your tasks
- ⏰ **Reminders** - Set date and time reminders with browser notifications
- 📝 **Notes** - Add detailed notes to your todos
- 📎 **File Attachments** - Attach files to your todos (up to 5MB each)
- 📊 **Statistics** - View completion stats
- 📋 **Todo Details** - Click any todo to view full details in a modal
- 🗂️ **History Tracking** - View history of all actions (add, complete, delete)
- 🔍 **History Management** - Select and delete specific history items or clear all
- 💾 **Local Storage** - All data persists in your browser
- 📱 **Responsive Design** - Works on desktop and mobile

## Pages

- **Home** - Main todo list with add/edit functionality
- **Saved Items** - View all todos (completed and pending)
- **History** - View and manage action history

## Technologies Used

- **React 18** - Frontend framework
- **React Router** - Navigation
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradients and animations
- **LocalStorage** - Data persistence
- **File API** - File upload and download
- **Notification API** - Browser notifications for reminders

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Adding Todos**: Enter text and optionally set reminders, add notes, or attach files
2. **Managing Todos**: Check off completed items, delete unwanted todos
3. **Reminders**: Set date/time reminders to get browser notifications
4. **View Details**: Click any todo to see full details including notes and files
5. **History**: View all actions in the History page, select and delete specific entries

## File Structure

```
src/
├── components/          # Reusable components
│   ├── ErrorBoundary.jsx
│   ├── Navigation.jsx
│   ├── Stats.jsx
│   ├── TodoDetailModal.jsx
│   ├── TodoInput.jsx
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── context/            # State management
│   └── TodoContext.jsx
├── pages/              # Page components
│   ├── History.jsx
│   ├── Home.jsx
│   └── SavedItems.jsx
├── App.jsx             # Main app component
├── App.css             # Styles
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Screenshots

[Add screenshots of your app here]

---

Made with ❤️ using React and Vite