/**
 * Name Validation Utility for Contact Us Form
 *
 * Rules:
 * - Rejects numbers and invalid special characters.
 * - Allows letters (including international/accented letters), spaces, hyphens, and apostrophes
 *   (both straight ' U+0027 and typographic/smart curly ’ U+2019 / ‘ U+2018).
 * - Must be at least 2 characters in length.
 * - Must contain at least one letter (prevents names consisting solely of hyphens or quotes).
 */

export const NAME_ALLOWED_CHARS_REGEX = /^[\p{L}\s'\u2018\u2019\u2010-\u2014\-]*$/u;
export const NAME_FULL_REGEX = /^[\p{L}\s'\u2018\u2019\u2010-\u2014\-]+$/u;
export const HAS_LETTER_REGEX = /\p{L}/u;

/**
 * Validates a name string.
 * @param {string} name - The name to validate.
 * @param {string} fieldLabel - The display label, e.g. "Parent's Name", "Child Name", or "Student Name".
 * @param {string} [requiredMessage] - Optional custom required message.
 * @returns {{ isValid: boolean, error: string }}
 */
export function validateName(name, fieldLabel = "Name", requiredMessage = null) {
  if (!name || typeof name !== "string" || !name.trim()) {
    return {
      isValid: false,
      error: requiredMessage || `${fieldLabel} is required.`,
    };
  }

  const trimmed = name.trim();

  if (trimmed.length < 2) {
    return {
      isValid: false,
      error:
        fieldLabel.includes("Parent")
          ? "Name must be at least 2 characters."
          : `${fieldLabel} must be at least 2 characters.`,
    };
  }

  if (!NAME_FULL_REGEX.test(trimmed) || !HAS_LETTER_REGEX.test(trimmed)) {
    return {
      isValid: false,
      error: `${fieldLabel} can only contain letters, spaces, hyphens, and apostrophes.`,
    };
  }

  return { isValid: true, error: "" };
}

/**
 * Checks if a string contains any invalid characters (e.g. while typing or pasting).
 * Returns true if ANY invalid character (numbers, invalid symbols, etc.) is present.
 * @param {string} value
 * @returns {boolean}
 */
export function hasInvalidNameChars(value) {
  if (!value || typeof value !== "string") return false;
  return !NAME_ALLOWED_CHARS_REGEX.test(value);
}

