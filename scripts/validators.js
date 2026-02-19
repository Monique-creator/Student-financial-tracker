// validators.js - regex rules

export const rules = {
  description: /^\S(?:.*\S)?$/, // no leading/trailing spaces
  amount: /^(0|[1-9]\d*)(\.\d{1,2})?$/, // integer or up to 2 decimals
  date: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, // YYYY-MM-DD
  category: /^[A-Za-z]+(?:[ -][A-Za-z]+)*$/, // letters, spaces, hyphens
  dupWord: /\b(\w+)\s+\1\b/ // advanced: duplicate words
};

export function validate(field, value) {
  return rules[field].test(value);
}

