export interface User {
id: number;
name: string;
email: string;
phone: string;
city: string;
}
export type UserForm = Omit<User, "id">;