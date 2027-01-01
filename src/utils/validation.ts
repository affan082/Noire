export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isValidPakistanPhone = (phone: string): boolean =>
  /^03\d{9}$/.test(phone.replace(/[\s-]/g, ''));

export const isNonEmpty = (value: string): boolean => value.trim().length > 0;

export const minLength = (value: string, min: number): boolean => value.trim().length >= min;
