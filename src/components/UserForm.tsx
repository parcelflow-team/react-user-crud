import { useEffect, useState } from "react";
import type { User, UserForm as UserFormData } from "../types/user";

interface UserFormProps {
  editingUser: User | null;
  onSubmit: (data: UserFormData) => Promise<boolean>;
  onCancelEdit: () => void;
}

export function UserForm({ editingUser, onSubmit, onCancelEdit }: UserFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof UserFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setPhone(editingUser.phone);
      setCity(editingUser.city);
      setErrors({});
    } else {
      setName("");
      setEmail("");
      setPhone("");
      setCity("");
      setErrors({});
    }
  }, [editingUser]);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof UserFormData, string>> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!phone.trim()) newErrors.phone = "Phone is required";
    if (!city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const success = await onSubmit({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
      });
      if (success && !editingUser) {
        setName("");
        setEmail("");
        setPhone("");
        setCity("");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <h2>{editingUser ? "Edit User" : "Add New User"}</h2>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Leanne Graham"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. name@example.com"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 079-123-4567"
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Amman"
          />
          {errors.city && <span className="field-error">{errors.city}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : editingUser ? "Update User" : "Add User"}
        </button>
        {editingUser && (
          <button type="button" className="btn-secondary" disabled={isSubmitting} onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}