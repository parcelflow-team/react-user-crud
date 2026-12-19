import { useState } from "react";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => Promise<void>;
}

export function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleConfirm() {
    setIsDeleting(true);
    try {
      await onDelete(user.id);
    } finally {
      setIsDeleting(false);
      setConfirmDelete(false);
    }
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-2">{user.name}</h3>
      <p className="my-1 text-gray-600 text-sm">Email: {user.email}</p>
      <p className="my-1 text-gray-600 text-sm">Phone: {user.phone}</p>
      <p className="my-1 text-gray-600 text-sm">City: {user.city}</p>

      {!confirmDelete ? (
        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            onClick={() => onEdit(user)}
            className="px-3.5 py-2 rounded-md bg-blue-600 text-white cursor-pointer hover:bg-blue-700"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="px-3.5 py-2 rounded-md bg-red-600 text-white cursor-pointer hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 mt-3">
          <span className="text-sm">Are you sure?</span>
          <button
            type="button"
            disabled={isDeleting}
            onClick={handleConfirm}
            className="px-3.5 py-2 rounded-md bg-red-600 text-white cursor-pointer hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isDeleting ? "Deleting.." : "Confirm"}
          </button>

          <button
            type="button"
            disabled={isDeleting}
            onClick={() => setConfirmDelete(false)}
            className="px-3.5 py-2 rounded-md bg-gray-500 text-white cursor-pointer hover:bg-gray-600 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}