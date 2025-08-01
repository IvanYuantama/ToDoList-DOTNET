import React, { useState } from "react";
import axios from "axios";

export default function AddTodo() {
  const [name, setName] = useState("");

  const handleAdd = async () => {
    if (!name.trim()) return;
    await axios.post("http://localhost:5245/api/todo", { name, isComplete: false });
    setName("");
    window.location.reload();
  };

  return (
    <div className="flex mb-6">
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="What do you want to do?" className="flex-grow border border-gray-300 p-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      <button onClick={handleAdd} className="bg-indigo-600 text-white px-5 rounded-r-lg hover:bg-indigo-700 transition-all">
        Add
      </button>
    </div>
  );
}
