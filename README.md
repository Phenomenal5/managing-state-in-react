# React To-Do List App

This project is a simple to-do list app built with React. It allows you to add, edit, delete, and complete tasks, with form validation and persistent storage using `localStorage`. The app demonstrates the use of React functional components, React Hooks, and basic state management patterns.

## Features

- **Display Tasks:** View a list of all your tasks.
- **Add Task:** Add a new task with a name and description.
- **Edit Task:** Update the name and description of an existing task.
- **Delete Task:** Remove a task with a confirmation prompt before deletion.
- **Complete Task:** Mark tasks as completed or active, with distinct styling.
- **Form Validation:** Ensure both task name and description are filled before saving.
- **Persistent Storage:** Save tasks to `localStorage` so they persist across page reloads.
- **(Optional) Filtering:** Filter tasks by completion status (All / Active / Completed), if implemented.

## Components

- **TaskForm:** Form for adding a new task or editing an existing one, with validation.
- **TaskList:** Renders the list of tasks.
- **TaskItem:** Displays individual task details and actions (complete, edit, delete).
- **App:** Root component that holds the main state and connects all components.

## Task Attributes

Each task typically has the following attributes:

- `id`: Unique identifier for the task.
- `name`: The title of the task.
- `description`: A short description of the task.
- `isCompleted`: Boolean indicating whether the task is completed.


## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd react-todo-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the app:**
   ```bash
   npm start
   ```

4. **Open `http://localhost:3000` to view it in your browser.**

## Folder Structure

```bash
react-todo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   ├── TaskItem.jsx
│   │   └── TaskList.jsx
│   ├── App.js
│   ├── index.js
│   └── index.css        # or separate CSS files per component
├── package.json
└── README.md
```



## Usage

- Use the **Add Task** form to create a new task (name and description are required).
- Click **Edit** on a task to modify its details in a pre-filled form.
- Toggle **Complete** (or a checkbox) to mark a task as completed or active.
- Click **Delete** to remove a task; confirm in the prompt to proceed.
- Refresh the page and verify that your tasks are still there (persisted via `localStorage`).

## Technologies Used

- React
- JavaScript (ES6+)
- CSS (for styling)
- Web Storage API (`localStorage`) for persistence

## License

This project is for educational purposes.