export const validateCompanyName = (companyName: string): string | null => {
  const trimmed = companyName.trim();

  if (!trimmed) {
    return "Company name is required.";
  }

  if (trimmed.length < 2) {
    return "Company name must be at least 2 characters.";
  }

  return null;
};

export const validateWebsite = (website: string): string | null => {
  if (!website) {
    return null; // optional field
  }

  const urlRegex = /^https?:\/\/[^\s$.?#].[^\s]*$/i;

  if (!urlRegex.test(website.trim())) {
    return "Please enter a valid website URL.";
  }

  return null;
};

export const validateHourlyRate = (hourlyRate: number): string | null => {
  if (hourlyRate === undefined || hourlyRate === null) {
    return null; // optional field
  }

  if (typeof hourlyRate !== "number" || isNaN(hourlyRate)) {
    return "Hourly rate must be a number.";
  }

  if (hourlyRate < 100 || hourlyRate > 1000) {
    return "Hourly rate must be between $100 and $1000.";
  }

  return null;
};

export const validateSkills = (skills: string[]): string | null => {
  if (!skills || skills.length === 0) {
    return "At least one skill is required.";
  }

  if (!Array.isArray(skills) || skills.some((skill) => typeof skill !== "string" || !skill.trim())) {
    return "Skills must be a list of non-empty text values.";
  }

  return null;
};