import React from 'react';
import TaskItem from './TaskItem';

const TaskList= ({ task, deleteTask, toggleComplete, setTaskToEdit }) => {
  return (
    <div className={`p-4 mb-4 rounded-lg border-l-4 shadow-sm transition-all ${
      task.completed ? 'bg-green-50 border-green-500 opacity-75' : 'bg-white border-blue-500'
    }`}>
      <TaskItem task={task} deleteTask={deleteTask} toggleComplete={toggleComplete} setTaskToEdit={setTaskToEdit} />
    </div>
  );
};

export default TaskList