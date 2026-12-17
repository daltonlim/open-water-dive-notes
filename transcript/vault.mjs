const magic = new TextEncoder().encode("OWFN-v1\n");
const saltLength = 16;
const ivLength = 12;
const tagLength = 128;
const headerLength = magic.length + saltLength + ivLength;

async function deriveKey(password, salt, usage) {
  const { subtle } = crypto;
  const material = await subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"],
  );
  return subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600_000 },
    material, { name: "AES-GCM", length: 256 }, false, [usage],
  );
}

function encryptionOptions(header) {
  return {
    name: "AES-GCM",
    iv: header.subarray(magic.length + saltLength),
    additionalData: header,
    tagLength,
  };
}

export async function seal(plaintext, password) {
  const header = new Uint8Array(headerLength);
  header.set(magic);
  crypto.getRandomValues(header.subarray(magic.length));
  const salt = header.subarray(magic.length, magic.length + saltLength);
  const key = await deriveKey(password, salt, "encrypt");
  const body = await crypto.subtle.encrypt(encryptionOptions(header), key, plaintext);
  const result = new Uint8Array(header.length + body.byteLength);
  result.set(header);
  result.set(new Uint8Array(body), header.length);
  return result;
}

export async function open(payload, password) {
  if (payload.length <= headerLength + tagLength / 8 || !magic.every((byte, i) => payload[i] === byte)) {
    throw new Error("Unrecognised transcript archive");
  }
  const header = payload.subarray(0, headerLength);
  const salt = header.subarray(magic.length, magic.length + saltLength);
  const key = await deriveKey(password, salt, "decrypt");
  return crypto.subtle.decrypt(encryptionOptions(header), key, payload.subarray(headerLength));
}
