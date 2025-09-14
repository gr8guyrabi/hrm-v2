import CryptoJS from 'crypto-js';

const secret = 'hrm-v2-secret';

const keySize = 256 / 32; // 256-bit key
const iterations = 1000; // PBKDF2 iterations

export const encrypt = (text: string): string => {
  // Generate a random salt
  const salt = CryptoJS.lib.WordArray.random(128 / 8);

  // Derive key using PBKDF2
  const key = CryptoJS.PBKDF2(secret, salt, {
    keySize,
    iterations,
  });

  // Generate random IV
  const iv = CryptoJS.lib.WordArray.random(128 / 8);

  // Encrypt
  const encrypted = CryptoJS.AES.encrypt(text, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  // Combine salt + iv + ciphertext
  const result = salt.toString() + iv.toString() + encrypted.toString();
  return result;
};

export const decrypt = (cipherText: string): string => {
  // Extract salt, iv, and ciphertext (all in hex)
  const saltHex = cipherText.slice(0, 32);
  const ivHex = cipherText.slice(32, 64);
  const encryptedHex = cipherText.slice(64);

  const salt = CryptoJS.enc.Hex.parse(saltHex);
  const iv = CryptoJS.enc.Hex.parse(ivHex);

  // Derive key using PBKDF2
  const key = CryptoJS.PBKDF2(secret, salt, {
    keySize,
    iterations,
  });

  // Decrypt
  const decrypted = CryptoJS.AES.decrypt(encryptedHex, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
};
