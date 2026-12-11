const CONFIRMED_YEARS_OF_EXPERIENCE = 5;

/** Returns the profile owner's confirmed experience value. */
export function getYearsOfExperience(): number {
  return CONFIRMED_YEARS_OF_EXPERIENCE;
}

/** Returns the shared experience label for profile sections. */
export function yearsLabel(): string {
  return String(getYearsOfExperience());
}
