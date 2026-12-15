import { useState } from "react";
import type { User } from "../types/user";

interface UserCardProps {
user:User;
onEdit: (user:User) => void;
onDelete: (id:number) => Promise<void>;
}