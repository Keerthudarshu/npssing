/**
 * Child / Student Date of Birth Validation Utility
 *
 * Age Criteria:
 * - Minimum age: 2.5 years (30 months) for Montessori/early entry.
 * - Maximum age: 18 years for school admission.
 *
 * Calendar Picker:
 * - min: 18 years ago from today
 * - max: 2.5 years (2 years and 6 months) ago from today
 */

export function parseDateString(dobString) {
  if (!dobString || typeof dobString !== "string") return null;
  const parts = dobString.trim().split("-");
  if (parts.length !== 3) return null;

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // 0-indexed
  const day = parseInt(parts[2], 10);

  if (isNaN(year) || isNaN(month) || isNaN(day)) return null;

  const date = new Date(year, month, day);
  // Verify date didn't overflow (e.g. Feb 31, Apr 31)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function calculateAgeInYears(birthDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let months =
    (today.getFullYear() - birthDate.getFullYear()) * 12 +
    (today.getMonth() - birthDate.getMonth());

  if (today.getDate() < birthDate.getDate()) {
    months -= 1;
  }

  return months / 12;
}

export function validateChildDob(dobString, fieldLabel = "Child's Date of Birth") {
  if (!dobString || typeof dobString !== "string" || !dobString.trim()) {
    return { isValid: false, error: `${fieldLabel} is required.` };
  }

  const birthDate = parseDateString(dobString);
  if (!birthDate) {
    return { isValid: false, error: "Please enter a valid date of birth." };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (birthDate > today) {
    return { isValid: false, error: "Date of birth cannot be in the future." };
  }

  const ageInYears = calculateAgeInYears(birthDate);

  // Minimum age: 2.5 years (30 months)
  if (ageInYears < 2.5) {
    return {
      isValid: false,
      error: "Child must be at least 2.5 years old for admission.",
    };
  }

  // Maximum age: 18 years
  if (ageInYears > 18) {
    return {
      isValid: false,
      error: "Child exceeds the maximum school admission age (18 years).",
    };
  }

  return { isValid: true, error: "" };
}

/**
 * Returns { min, max } formatted as YYYY-MM-DD for <input type="date">
 * - max: exactly 2.5 years (2 years and 6 months) ago from today
 * - min: exactly 18 years ago from today
 */
export function getDobInputBounds(oldestAgeYears = 18, youngestAgeYears = 2.5) {
  const today = new Date();

  // Helper to subtract years and months accurately without calendar rollover issues
  const getDateString = (years, months = 0) => {
    let targetYear = today.getFullYear() - years;
    let targetMonth = today.getMonth() - months;
    let targetDay = today.getDate();

    while (targetMonth < 0) {
      targetMonth += 12;
      targetYear -= 1;
    }

    // Clamp day to max days in target month (e.g. Feb 28/29, Apr 30)
    const daysInMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
    if (targetDay > daysInMonth) {
      targetDay = daysInMonth;
    }

    const y = targetYear;
    const m = String(targetMonth + 1).padStart(2, "0");
    const d = String(targetDay).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  // 18 years ago
  const min = getDateString(oldestAgeYears, 0);

  // 2.5 years ago (2 years and 6 months)
  const years = Math.floor(youngestAgeYears);
  const remainingMonths = Math.round((youngestAgeYears - years) * 12);
  const max = getDateString(years, remainingMonths);

  return { min, max };
}
