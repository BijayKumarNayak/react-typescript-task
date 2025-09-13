// src/utils/crypto.ts
import CryptoJS from "crypto-js";

const secret_key = import.meta.env.VITE_SECRET_KEY  || "default_secret_key" 

export const encryptData = (data: any): string => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), secret_key).toString();
};

export const decryptData = (encryptedData: string): any => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, secret_key);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
};
