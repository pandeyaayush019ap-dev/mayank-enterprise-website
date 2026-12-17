import { siteConfig } from "@/config/site";

export interface WhatsAppEnquiryParams {
  productName?: string;
  categoryName?: string;
  inquiryReference?: string;
  customMessage?: string;
  phoneDigits?: string;
}

export function buildWhatsAppMessage({
  productName,
  categoryName,
  inquiryReference,
  customMessage,
}: WhatsAppEnquiryParams = {}): string {
  if (customMessage) {
    return customMessage;
  }

  if (productName) {
    const refPart = inquiryReference ? ` (Ref: ${inquiryReference})` : "";
    const categoryPart = categoryName ? ` under ${categoryName}` : "";
    return `Hello Mayank Enterprise, I would like to enquire about "${productName}"${categoryPart}${refPart}. Please share availability, specifications, and a quotation.`;
  }

  if (categoryName) {
    return `Hello Mayank Enterprise, I would like to enquire about your ${categoryName} products and request a quotation.`;
  }

  return siteConfig.defaultWhatsAppMessage;
}

export function buildWhatsAppUrl(params: WhatsAppEnquiryParams = {}): string {
  const digits = params.phoneDigits ?? siteConfig.primaryWhatsAppDigits;
  const message = buildWhatsAppMessage(params);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
