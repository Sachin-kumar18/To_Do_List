import React, { useState } from "react";
import AddTask from "./AddTask/AddTask";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  // Add new task
  const handleAddTask = (newTask) => {
    const task = { id: Date.now(), text: newTask, completed: false };
    setTasks([...tasks, task]);
  };

  // Update existing task
  const handleUpdateTask = (id, newText) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
    setEditingTask(null);
  };

  // ✅ Filter + Search logic
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.text
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    if (filter === "complete") return task.completed && matchesSearch;
    if (filter === "incomplete") return !task.completed && matchesSearch;
    return matchesSearch; // all
  });

  return (
    <div className={darkMode ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      <h2 className="p-10 flex justify-center font-bold">TODO LIST</h2>

      {/* 🔎 Search + Filter + Theme Toggle */}
      <div className="flex justify-center items-center gap-3">
        {/* Search Bar */}
        <div className="relative">
          <input
            className={`border w-80 h-10 p-2 rounded focus:outline-none focus:ring-2 
              ${darkMode ? "bg-black text-white border-gray-500 focus:ring-white" 
                         : "bg-white text-black border-violet-400 focus:ring-violet-500"}`}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search note..."
          />
          <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
        </div>

        {/* Dropdown Filter */}
        <select
          className={`px-3 py-2 rounded border 
            ${darkMode ? "bg-black text-white border-gray-500" 
                       : "bg-violet-500 text-white border-violet-500"}`}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">ALL</option>
          <option value="complete">Complete</option>
          <option value="incomplete">Incomplete</option>
        </select>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-violet-500 text-white"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Add Task Modal */}
      <AddTask
        onAddTask={handleAddTask}
        onUpdateTask={handleUpdateTask}
        editingTask={editingTask}
        setEditingTask={setEditingTask}
      />

      {/* Tasks */}
      <div className="mt-6 flex flex-col items-center">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between border-b py-2 w-96 
              ${darkMode ? "border-gray-600" : "border-gray-300"}`}
          >
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>
                  setTasks(
                    tasks.map((t) =>
                      t.id === task.id ? { ...t, completed: !t.completed } : t
                    )
                  )
                }
                className="w-5 h-5 text-violet-500 border-2 border-violet-400 rounded mr-3"
              />
              <span
                className={`font-medium ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                className="text-violet-500 hover:text-violet-700"
                onClick={() => setEditingTask(task)}
              >
                ✏️
              </button>
              <button
                className="text-red-500 hover:text-red-700"
                onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
