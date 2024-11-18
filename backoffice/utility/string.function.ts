export const Capitalize = (s: string): string => {
  return String(s[0]).toUpperCase() + String(s).slice(1);
}