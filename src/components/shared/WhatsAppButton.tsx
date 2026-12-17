import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, type WhatsAppEnquiryParams } from "@/lib/whatsapp";

interface WhatsAppButtonProps extends WhatsAppEnquiryParams {
  label?: string;
  variant?: "primary" | "secondary" | "outline" | "dark-outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

const VARIANT_CLASSES = {
  primary:
    "bg-[#1F8A4C] text-white hover:bg-[#19723E] border border-[#1F8A4C] shadow-sm",
  secondary:
    "bg-[#11112D] text-white hover:bg-[#1E1E4A] border border-[#11112D]",
  outline:
    "bg-white text-[#11112D] border border-[#11112D]/20 hover:border-[#1F8A4C] hover:text-[#19723E]",
  "dark-outline":
    "bg-white/[0.06] text-white border border-white/30 hover:bg-[#1F8A4C] hover:border-[#1F8A4C]",
  ghost:
    "bg-transparent text-[#42115D] hover:bg-[#42115D]/8 border border-transparent",
} as const;

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs min-h-[40px]",
  md: "px-4 py-2.5 text-sm min-h-[44px]",
  lg: "px-6 py-3.5 text-sm min-h-[48px]",
} as const;

export function WhatsAppButton({
  productName,
  categoryName,
  inquiryReference,
  customMessage,
  phoneDigits,
  label = "Enquire on WhatsApp",
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl({
    productName,
    categoryName,
    inquiryReference,
    customMessage,
    phoneDigits,
  });

  const accessibleLabel = productName
    ? `${label} about ${productName}`
    : categoryName
      ? `${label} about ${categoryName}`
      : label;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
