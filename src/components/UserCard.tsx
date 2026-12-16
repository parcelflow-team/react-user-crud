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
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>City: {user.city}</p>

      {!confirmDelete ? (
        <div className="delete-class">
          <button type="button" onClick={() => onEdit(user)}>
            Edit
          </button>

          <button type="button" onClick={() => setConfirmDelete(true)}>
            Delete
          </button>
        </div>
      ) : (
        <div className="delete-confirm">
          <span>Are you sure ?</span>
          <button type="button" disabled={isDeleting} onClick={handleConfirm}>
            {isDeleting ? "Deleting.." : "Confirm"}
          </button>

          <button
            type="button"
            disabled={isDeleting}
            onClick={() => setConfirmDelete(false)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}