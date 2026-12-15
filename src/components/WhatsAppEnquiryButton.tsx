import { PrimaryButton, SecondaryButton } from "./Buttons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppEnquiryButtonProps {
  packageName?: string;
  customNote?: string;
  label?: string;
  className?: string;
  variant?: "primary" | "secondary";
}

export function WhatsAppEnquiryButton({
  packageName,
  customNote,
  label = "Enquire on WhatsApp",
  className = "",
  variant = "primary",
}: WhatsAppEnquiryButtonProps) {
  const url = buildWhatsAppUrl(packageName, customNote);
  const Button = variant === "secondary" ? SecondaryButton : PrimaryButton;

  return (
    <Button href={url} external className={className}>
      {label}
    </Button>
  );
}
