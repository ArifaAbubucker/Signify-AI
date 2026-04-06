export const formatTime = (date: string) => {
  return new Date(date).toLocaleTimeString();
};

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString();
};