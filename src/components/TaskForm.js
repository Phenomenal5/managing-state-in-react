import React, { useEffect, useState } from "react";

const TaskForm = ({ addTask, editTask, taskToEdit, setTaskToEdit }) => {
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (taskToEdit) {
      setTaskName(taskToEdit.name);
      setDescription(taskToEdit.description);
    }
  }, [taskToEdit]);

    // Handle form submission  
   const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Ensure fields aren't empty
    if (!taskName.trim() || !description.trim()) {
      alert("Please fill in both fields.");
      return;
    }
    // Check if we are editing or adding a new task
    if (taskToEdit) {
      editTask({ ...taskToEdit, name: taskName, description });
      setTaskToEdit(null);
    } else {
      addTask({ 
        id: Date.now(), 
        name: taskName, 
        description, 
        completed: false 
      });
    }

    setTaskName('');
    setDescription('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-100"
    >
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        {taskToEdit ? "✏️ Edit Task" : "➕ Add New Task"}
      </h3>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Task Name"
          className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none h-24"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
          >
            {taskToEdit ? "Update Task" : "Add Task"}
          </button>
          {taskToEdit && (
            <button
              onClick={() => {
                setTaskToEdit(null);
                setTaskName("");
                setDescription("");
              }}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
