// Production-ready approach that works in both dev and production
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL 

console.log('🔗 API Base URL:', API_BASE_URL);
console.log('typeof API_BASE_URL:', typeof API_BASE_URL);