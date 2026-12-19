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

  const inputClass =
    "px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-2 focus:outline-blue-600 focus:border-transparent";

  return (
    <form className="bg-white p-5 rounded-xl shadow-sm mb-6" onSubmit={handleSubmit} noValidate>
      <h2 className="text-lg font-semibold mb-4">
        {editingUser ? "Edit User" : "Add New User"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="flex flex-col gap-1">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Leanne Graham"
            className={inputClass}
          />
          {errors.name && <span className="text-red-600 text-xs">{errors.name}</span>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. name@example.com"
            className={inputClass}
          />
          {errors.email && <span className="text-red-600 text-xs">{errors.email}</span>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 079-123-4567"
            className={inputClass}
          />
          {errors.phone && <span className="text-red-600 text-xs">{errors.phone}</span>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Amman"
            className={inputClass}
          />
          {errors.city && <span className="text-red-600 text-xs">{errors.city}</span>}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-3.5 py-2 rounded-md bg-blue-600 text-white cursor-pointer hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Saving..." : editingUser ? "Update User" : "Add User"}
        </button>
        {editingUser && (
          <button
            type="button"
            className="px-3.5 py-2 rounded-md bg-gray-500 text-white cursor-pointer hover:bg-gray-600 disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={isSubmitting}
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}