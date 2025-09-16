import React, { useState, useEffect } from "react";

const AddTask = ({ onAddTask, onUpdateTask, editingTask, setEditingTask }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState("");

  // Open modal with existing text if editing
  useEffect(() => {
    if (editingTask) {
      setNote(editingTask.text);
      setIsOpen(true);
    }
  }, [editingTask]);

  const handleClose = () => {
    setIsOpen(false);
    setNote("");
    setEditingTask(null);
  };

  const handleApply = () => {
    if (note.trim() === "") return;

    if (editingTask) {
      onUpdateTask(editingTask.id, note); // update existing task
    } else {
      onAddTask(note); // add new
    }

    handleClose();
  };

  return (
    <div>
      {/* Floating + Button */}
      {!editingTask && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed pb-1.5 bottom-16 right-103 bg-blue-600 text-white  w-14 h-14 rounded-full text-3xl hover:bg-blue-700"
        >
          +
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-center">
              {editingTask ? "Edit Task" : "New Task"}
            </h2>
            <input
              type="text"
              placeholder="Input your note..."
              value={note}
              className="border border-violet-500 w-full px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-violet-500"
              onChange={(e) => setNote(e.target.value)}
            />

            <div className="flex justify-between mt-6">
              <button
                onClick={handleClose}
                className="px-4 py-2 border border-violet-500 text-violet-500 rounded hover:bg-violet-100"
              >
                CANCEL
              </button>
              <button
                onClick={handleApply}
                className="px-4 py-2 bg-violet-500 text-white rounded hover:bg-violet-600"
              >
                {editingTask ? "UPDATE" : "APPLY"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddTask;
