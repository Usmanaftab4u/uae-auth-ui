export const strictEmail = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,3}$/;
// Min 8, 1 lowercase, 1 uppercase, 1 number, 1 special
export const strongPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

// UAE mobile basic patterns: 0501234567 OR +971501234567 OR 971501234567
export const uaePhone = /^(?:\+971|971|0)?5\d{8}$/;
