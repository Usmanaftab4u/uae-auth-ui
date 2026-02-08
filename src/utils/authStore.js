const USERS_KEY = "uae_demo_users_v1";
const SESSION_KEY = "uae_demo_session_v1";
const FLASH_KEY = "uae_demo_flash_v1";

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return String(h);
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email) {
  const users = readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function addUser(profile, password) {
  const users = readUsers();
  users.push({
    id: crypto.randomUUID(),
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone || "",
    passwordHash: simpleHash(password),
  });
  writeUsers(users);
}

export function loginWithEmail(email, password) {
  const user = findUserByEmail(email);
  if (!user) return false;
  if (user.passwordHash !== simpleHash(password)) return false;

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ id: user.id, email: user.email, fullName: user.fullName })
  );
  return true;
}

export function getSessionUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function setFlash(message) {
  localStorage.setItem(FLASH_KEY, message || "");
}

export function getFlash() {
  return localStorage.getItem(FLASH_KEY) || "";
}

export function clearFlash() {
  localStorage.removeItem(FLASH_KEY);
}
