export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@careercatalyst.com";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917887096421";

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const CAL_BOOKING_URL = getWhatsAppUrl(
  "Hi, I'd like to book a Free 15-Min Resume Audit & Strategy Call with Career Catalyst."
);

export const WHATSAPP_URL = getWhatsAppUrl(
  "Hi, I'd like to learn more about Career Catalyst's Done-For-You US Job Application service."
);

export const ACCEPTED_PAYMENT_METHODS = ["PayPal", "Wise"] as const;

export const siteConfig = {
  name: "Career Catalyst",
  tagline: "Done-For-You US Job Applications, Role-Specific ATS Resumes & LinkedIn SEO",
  description:
    "Stop spending 20 hours a week on Workday. We build role-specific ATS resumes (PDF + .docx), optimize your LinkedIn for recruiters, and manually submit JD-tailored US job applications with a live daily tracker.",
  calBookingUrl: CAL_BOOKING_URL,
  contactEmail: CONTACT_EMAIL,
  whatsappUrl: WHATSAPP_URL,
  acceptedPaymentMethods: ACCEPTED_PAYMENT_METHODS,
} as const;
