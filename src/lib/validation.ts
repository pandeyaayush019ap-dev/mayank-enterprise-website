export interface EnquiryPayload {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  productOrCategory: string;
  requirementDetails: string;
  /** Honeypot field — must remain empty for legitimate human submissions. */
  website?: string;
}

export type EnquiryFieldName = keyof Omit<EnquiryPayload, "website">;

export type EnquiryValidationErrors = Partial<Record<EnquiryFieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 10;
const PHONE_DIGITS_MAX = 15;

export function sanitizeText(value: unknown, maxLength = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function validateEnquiryPayload(
  raw: Partial<Record<keyof EnquiryPayload, unknown>>
): {
  valid: boolean;
  data: EnquiryPayload;
  errors: EnquiryValidationErrors;
  isSpam: boolean;
} {
  const website = sanitizeText(raw.website, 120);
  const isSpam = website.length > 0;

  const data: EnquiryPayload = {
    name: sanitizeText(raw.name, 120),
    companyName: sanitizeText(raw.companyName, 160),
    phone: sanitizeText(raw.phone, 30),
    email: sanitizeText(raw.email, 160),
    productOrCategory: sanitizeText(raw.productOrCategory, 160),
    requirementDetails: sanitizeText(raw.requirementDetails, 2000),
    website,
  };

  const errors: EnquiryValidationErrors = {};

  if (data.name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  if (data.companyName.length < 2) {
    errors.companyName =
      "Please enter your company or organisation name.";
  }

  const digitsOnly = data.phone.replace(/\D/g, "");
  if (
    digitsOnly.length < PHONE_DIGITS_MIN ||
    digitsOnly.length > PHONE_DIGITS_MAX
  ) {
    errors.phone =
      "Enter a valid phone or WhatsApp number with 10 to 15 digits.";
  }

  if (!EMAIL_PATTERN.test(data.email)) {
    errors.email =
      "Enter an email address in the format name@company.com.";
  }

  if (data.productOrCategory.length < 2) {
    errors.productOrCategory =
      "Please select a product category or specify an item.";
  }

  if (data.requirementDetails.length < 10) {
    errors.requirementDetails =
      "Please describe your requirement (quantity, grade, or delivery location) in at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0 && !isSpam,
    data,
    errors,
    isSpam,
  };
}
