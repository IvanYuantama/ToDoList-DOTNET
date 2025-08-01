import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5245/api/todo");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.name);
  };

  const handleSaveEdit = async (id) => {
    await axios.put(`http://localhost:5245/api/todo/${id}`, {
      id,
      name: editingText,
      isComplete: false,
    });
    setEditingId(null);
    setEditingText("");
    fetchTodos();
  };

  const handleDelete = async (id) => {
    const result = await MySwal.fire({
      title: "Apakah kamu yakin?",
      text: "Data tidak bisa dikembalikan setelah dihapus!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#3b82f6", // blue-500
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      await axios.delete(`http://localhost:5245/api/todo/${id}`);
      fetchTodos();
      MySwal.fire("Berhasil!", "Todo telah dihapus.", "success");
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Daftar Todo</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between mb-3 border rounded p-3 shadow-sm">
            {editingId === todo.id ? (
              <>
                <input type="text" value={editingText} onChange={(e) => setEditingText(e.target.value)} className="flex-grow border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <button onClick={() => handleSaveEdit(todo.id)} className="ml-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">
                  Simpan
                </button>
              </>
            ) : (
              <>
                <span className="flex-grow">{todo.name}</span>
                <button onClick={() => handleEdit(todo)} className="ml-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">
                  Edit
                </button>
                <button onClick={() => handleDelete(todo.id)} className="ml-3 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition">
                  Hapus
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
