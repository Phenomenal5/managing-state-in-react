import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';

function App() {
  // Get task from localstorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('my-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // Decleration of variable for task we want to edit
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Save to localstorage whenever task changes
  useEffect(() => {
    localStorage.setItem('my-tasks', JSON.stringify(tasks));
  } ,[tasks])

  const addTask = (task) => {
    setTasks([...tasks, task])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? {...task, completed: !task.completed}: task))
  }

  const editTask = (updatedTask) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task))
  }


  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">FocusFlow</h1>
          <p className="text-gray-500 mt-2">Manage your daily tasks efficiently.</p>
        </header>

        <TaskForm 
          addTask={addTask} 
          editTask={editTask} 
          taskToEdit={taskToEdit} 
          setTaskToEdit={setTaskToEdit} 
        />

        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Your Tasks</h2>
          {tasks.length === 0 ? (
            <p className="text-center text-gray-400 italic py-10">No tasks yet. Start by adding one above!</p>
          ) : (
            tasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                deleteTask={deleteTask} 
                toggleComplete={toggleComplete} 
                setTaskToEdit={setTaskToEdit} 
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;