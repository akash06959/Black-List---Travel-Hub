import { PrimaryButton } from "./Buttons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppEnquiryButtonProps {
  packageName?: string;
  customNote?: string;
  label?: string;
  className?: string;
}

export function WhatsAppEnquiryButton({
  packageName,
  customNote,
  label = "Enquire on WhatsApp",
  className = "",
}: WhatsAppEnquiryButtonProps) {
  const url = buildWhatsAppUrl(packageName, customNote);

  return (
    <PrimaryButton href={url} external className={className}>
      {label}
    </PrimaryButton>
  );
}
