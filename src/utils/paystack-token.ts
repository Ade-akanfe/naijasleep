import { createCipheriv, createDecipheriv, randomBytes } from "crypto";

export interface EncryptedPaystackAuthorization {
  ciphertext: string;
  nonce: string;
  authTag: string;
  version: 1;
}

function getEncryptionKey(): Buffer {
  const encodedKey = process.env.PAYSTACK_TOKEN_ENCRYPTION_KEY;

  if (!encodedKey) {
    throw new Error("PAYSTACK_TOKEN_ENCRYPTION_KEY is not configured");
  }

  const key = Buffer.from(encodedKey, "base64");
  if (key.length !== 32) {
    throw new Error(
      "PAYSTACK_TOKEN_ENCRYPTION_KEY must be a base64-encoded 32-byte key",
    );
  }

  return key;
}

export function encryptPaystackAuthorization(
  authorization: string,
): EncryptedPaystackAuthorization {
  if (!authorization) {
    throw new Error("Paystack authorization code is required");
  }

  const nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), nonce);
  const ciphertext = Buffer.concat([
    cipher.update(authorization, "utf8"),
    cipher.final(),
  ]);

  return {
    ciphertext: ciphertext.toString("base64"),
    nonce: nonce.toString("base64"),
    authTag: cipher.getAuthTag().toString("base64"),
    version: 1,
  };
}

export function decryptPaystackAuthorization(
  encrypted: EncryptedPaystackAuthorization,
): string {
  if (encrypted.version !== 1) {
    throw new Error("Unsupported Paystack authorization encryption version");
  }

  const decipher = createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(encrypted.nonce, "base64"),
  );
  decipher.setAuthTag(Buffer.from(encrypted.authTag, "base64"));

  return Buffer.concat([
    decipher.update(Buffer.from(encrypted.ciphertext, "base64")),
    decipher.final(),
  ]).toString("utf8");
}
