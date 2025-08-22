export const generateSessionId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};