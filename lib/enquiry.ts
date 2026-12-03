import { countries, enquiryTypes, yarns } from "@/content/data";

export type EnquiryField =
  | "name"
  | "company"
  | "email"
  | "country"
  | "type"
  | "yarn"
  | "volume"
  | "message"
  | "consent";

export type EnquiryInput = Partial<Record<EnquiryField | "unit" | "source" | "website", unknown>>;

export type EnquiryData = {
  name: string;
  company: string;
  email: string;
  country: string;
  type: (typeof enquiryTypes)[number];
  yarn: string;
  volume: string;
  message: string;
  consent: true;
  unit: string;
  source: string;
};

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const fieldOrder: EnquiryField[] = [
  "name",
  "company",
  "email",
  "country",
  "type",
  "yarn",
  "volume",
  "message",
  "consent",
];

export const fieldLabels: Record<EnquiryField, string> = {
  name: "Name",
  company: "Company",
  email: "Business email",
  country: "Country",
  type: "Enquiry type",
  yarn: "Yarn of interest",
  volume: "Monthly volume",
  message: "Message",
  consent: "Privacy consent",
};

const str = (v: unknown, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : typeof v === "boolean" ? String(v) : "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(
  input: EnquiryInput,
): { ok: true; data: EnquiryData } | { ok: false; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};
  const name = str(input.name, 120);
  const company = str(input.company, 160);
  const email = str(input.email, 200);
  const country = str(input.country, 80);
  const type = str(input.type, 20);
  const yarn = str(input.yarn, 80);
  const volume = str(input.volume, 120);
  const message = str(input.message, 4000);
  const consentRaw = input.consent;
  const consent = consentRaw === true || consentRaw === "on" || consentRaw === "true";

  if (!name) errors.name = "Enter your name.";
  if (!company) errors.company = "Enter your company name.";
  if (!email) errors.email = "Enter your business email.";
  else if (!EMAIL.test(email))
    errors.email = "Enter an email address in the format name@company.com.";
  if (!country) errors.country = "Select your country.";
  else if (!countries.includes(country)) errors.country = "Select a country from the list.";
  if (!type) errors.type = "Choose what your enquiry is about.";
  else if (!(enquiryTypes as readonly string[]).includes(type))
    errors.type = "Choose quote, sample, technical or other.";
  if (yarn && yarn !== "not-sure" && !yarns.some((y) => y.slug === yarn))
    errors.yarn = "Choose a yarn from the list.";
  if (!consent) errors.consent = "Tick the box to agree to how we use your details.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      name,
      company,
      email,
      country,
      type: type as EnquiryData["type"],
      yarn,
      volume,
      message,
      consent: true,
      unit: str(input.unit, 40),
      source: str(input.source, 200),
    },
  };
}
