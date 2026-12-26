export const MAX_NAME = 40;
export const MAX_MESSAGE = 140;

const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;

function clean(raw, max) {
  if (raw === null || raw === undefined) return null;
  const text = Array.from(raw.replace(CONTROL_CHARS, "").trim()).slice(0, max).join("");
  return text.length > 0 ? text : null;
}

// Reads ?n=<sender> and ?m=<message>. Values are plain text; they are never parsed as markup.
export function readParams(search) {
  const query = new URLSearchParams(search);
  return {
    name: clean(query.get("n"), MAX_NAME),
    message: clean(query.get("m"), MAX_MESSAGE),
  };
}
