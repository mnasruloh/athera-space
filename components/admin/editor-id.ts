export function createEditorId(prefix: "item" | "kategori" | "promo") {
  // Editors also run on phones connected to the development server over HTTP.
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${prefix}-${id}`;
}
