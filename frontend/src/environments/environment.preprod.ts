// src/environments/environment.preprod.ts (PREPROD)
export const environment = {
  production: true,
  apiUrl: 'https://api.washburn.com/security-base/api', // URL réelle du SSO
  frontUrl: 'https://security.washburn.com/',
  enableAutoLogin: false, // Toujours false en production
  devCredentials: null // Pas de credentials en prod
};