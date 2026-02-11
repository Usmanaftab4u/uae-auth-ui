const USERS_KEY = "auth_users_v1";
const SESSION_KEY = "auth_session_v1";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function setUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signup({ fullName, email, phone, password }) {
  const users = getUsers();
  const exists = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
  if (exists) return { ok: false, reason: "EMAIL_EXISTS" };

  const newUser = {
    id: crypto.randomUUID(),
    fullName,
    email,
    phone: phone || "",
    password,
  };

  users.push(newUser);
  setUsers(users);
  return { ok: true };
}

export function login({ email, password }) {
  const users = getUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!user) return { ok: false };

  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  return { ok: true, user };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSessionUser() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!session?.userId) return null;
    const users = getUsers();
    return users.find((u) => u.id === session.userId) || null;
  } catch {
    return null;
  }
}
