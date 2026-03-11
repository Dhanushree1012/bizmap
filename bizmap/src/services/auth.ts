export type Role = "entrepreneur" | "seller" | "admin";

export interface User {
  email: string;
  password: string;
  role: Role;
}

const USER_STORAGE_KEY = "bizmap_users";

function loadUsers(): User[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(USER_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
}

/**
 * Registers a new user. Returns true if successful, false if user already exists.
 */
export function signUp(user: User): boolean {
  const users = loadUsers();
  // allow multiple roles per email? just check email+role
  const exists = users.some((u) => u.email === user.email && u.role === user.role);
  if (exists) return false;
  users.push(user);
  saveUsers(users);
  return true;
}

/**
 * Validates credentials for given role. Returns true if match found.
 */
export function login(email: string, password: string, role: Role): boolean {
  // admin hardcoded
  if (role === "admin") {
    if (email === "dhanushree@1012" && password === "dhanu@1012") {
      return true;
    }
    return false;
  }
  const users = loadUsers();
  return users.some((u) => u.email === email && u.password === password && u.role === role);
}

export function getCurrentUser() {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem("bizmap_user");
  if (!stored) return null;
  try {
    return JSON.parse(stored) as { email: string; role: Role };
  } catch {
    return null;
  }
}
