import { useEffect, useRef, useState } from "react";
import { createUser, deleteUser, getUsers, updateUser } from "./api/usersApi";
import { UserForm } from "./components/UserForm";
import { UserList } from "./components/UserList";
import type { User, UserForm as UserFormData } from "./types/user";
import "./App.css";

interface ToastState {
  message: string;
  type: "success" | "error";
}

export function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  function showToast(message: string, type: "success" | "error" = "success") {
    if (toastTimeoutRef.current !== null) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    setToast({ message, type });
    toastTimeoutRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimeoutRef.current = null;
    }, 3000);
  }

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
    return () => {
      if (toastTimeoutRef.current !== null) {
        window.clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

 async function handleFormSubmit(data: UserFormData): Promise<boolean> {
  try {
    if (editingUser) {
      const updated = await updateUser(editingUser.id, data);
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...updated, id: editingUser.id } : u))
      );
      setEditingUser(null);
      showToast("User updated successfully", "success");
    } else {
      const created = await createUser(data);
      const uniqueUser: User = { ...created, id: Date.now() };
      setUsers((prev) => [uniqueUser, ...prev]);
      showToast("User created successfully", "success");
    }
    return true;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save user";
    showToast(message, "error");
    return false;
  }
}

  async function handleDelete(id: number) {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      if (editingUser?.id === id) setEditingUser(null);
      showToast("User deleted successfully", "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete user";
      showToast(message, "error");
    }
  }

  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
    );
  });

  return (
    <div className="container">
      <header className="header">
        <h1>Users Directory ({users.length})</h1>
        <div className="search-box">
          <label htmlFor="search" className="sr-only">Search users</label>
          <input
            id="search"
            type="text"
            placeholder="Search by name, email, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {toast && (
        <div
          className={`toast ${toast.type === "error" ? "toast-error" : ""}`}
          role={toast.type === "error" ? "alert" : "status"}
        >
          {toast.message}
        </div>
      )}

      <UserForm
        editingUser={editingUser}
        onSubmit={handleFormSubmit}
        onCancelEdit={() => setEditingUser(null)}
      />

      {loading && <p className="status-msg">Loading users...</p>}

      {error && (
        <div className="error-box">
          <p>{error}</p>
          <button type="button" onClick={loadUsers}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <UserList
          users={filteredUsers}
          onEdit={(user) => setEditingUser(user)}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;