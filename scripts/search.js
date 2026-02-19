// search.js - regex search + highlight

export function compileRegex(pattern) {
  try {
    return new RegExp(pattern, "gi"); // case-insensitive
  } catch {
    return null; // invalid regex
  }
}

export function highlight(text, regex) {
  if (!regex || !text) return text;
  return text.replace(regex, match => `<mark>${match}</mark>`);
}

