// src/environments/environment.prod.ts (PROD)
export const environment = {
  production: true,
  apiUrl: 'https://api.washburn.com/security-base/api',
  frontUrl: 'https://security.washburn.com/',
  enableAutoLogin: false, // Toujours false en production
  devCredentials: null // Pas de credentials en prod
};