// Simple AES encryption/decryption using CryptoJS
import CryptoJS from 'crypto-js';


const DEFAULT_SECRET_KEY = import.meta.env.VITE_PASSWORD_SECRET || 'default_secret_key';

export function encryptPassword(password, secretKey = DEFAULT_SECRET_KEY) {
  return CryptoJS.AES.encrypt(password, secretKey).toString();
}

export function decryptPassword(ciphertext, secretKey = DEFAULT_SECRET_KEY) {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, secretKey);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return '';
  }
}
