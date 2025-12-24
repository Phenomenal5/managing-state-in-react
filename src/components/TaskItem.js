import React from 'react'

const TaskItem = ({ task, deleteTask, toggleComplete, setTaskToEdit }) => {
  return (
    <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className={`text-lg font-bold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
            {task.name}
          </h4>
          <p className={`mt-1 ${task.completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
            {task.description}
          </p>
        </div>
        
        <div className="flex gap-2 ml-4">
          <button 
            onClick={() => toggleComplete(task.id)}
            className={`px-3 py-1 rounded text-sm font-medium transition ${
              task.completed ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
            }`}
          >
            {task.completed ? 'Undo' : 'Done'}
          </button>
          <button 
            onClick={() => setTaskToEdit(task)}
            className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm font-medium hover:bg-gray-200"
          >
            Edit
          </button>
          <button 
            onClick={() => deleteTask(task.id)}
            className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm font-medium hover:bg-red-200"
          >
            Delete
          </button>
        </div>
      </div>
  )
}

export default TaskItem