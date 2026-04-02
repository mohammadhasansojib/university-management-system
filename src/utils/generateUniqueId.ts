export const generateUniqueId = (): string => {
  // 10-digit unique number: timestamp + random digits
  const timestamp = Date.now().toString().slice(-6); // last 6 digits of timestamp
  const random = Math.floor(1000 + Math.random() * 9000).toString(); // 4 random digits
  return timestamp + random; // total 10 digits
};