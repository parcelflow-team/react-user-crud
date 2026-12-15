import type { User, UserForm } from "../types/user";
const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers(): Promise<User[]> {
const response = await fetch(BASE_URL);
if (!response.ok){
throw new Error("Failed to fetch users");
}

const data = await response.json();
return data.map((u: { id: number; name: string; email: string; phone: string; address?: { city?: string } }) => ({
id: u.id,
name: u.name,
email: u.email,
phone: u.phone,
city: u.address?.city ?? "",
}));
}

export async function createUser(data: UserForm): Promise<User>{
const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  return response.json();
}

export async function updateUser(id: number, data: UserForm): Promise<User> {
const response = await fetch(`${BASE_URL}/${id}`, {
method: "PUT",
headers: {"Content-Type": "application/json" },
body: JSON.stringify(data),
});
if (!response.ok) {
throw new Error("Failed to update the user");
}
return response.json();
}

export async function deleteUser(id: number): Promise<void> {
const response = await fetch(`${BASE_URL}/${id}`, {
method: "DELETE",
});
if (!response.ok) {
throw new Error("Failed to delete the user");
}
}