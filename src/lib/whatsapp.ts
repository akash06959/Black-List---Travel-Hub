const DEFAULT_WHATSAPP_NUMBERS = ["916238324918", "918075960157"];

export function getWhatsAppBusinessNumbers(): string[] {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER || "";
  const numbers = raw
    .split(/[,;]+/)
    .map((value) => value.replace(/[^\d]/g, ""))
    .filter((value) => value.length >= 10);

  return numbers.length > 0 ? numbers : DEFAULT_WHATSAPP_NUMBERS;
}

export function getWhatsAppBusinessNumber(): string {
  return getWhatsAppBusinessNumbers()[0];
}

export function buildTelUrl(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/[^\d+]/g, "")}`;
}

export function buildPackageWhatsAppMessage(packageName?: string, customNote?: string): string {
  const base = packageName
    ? `Hi, I would like to enquire about the ${packageName} package. Please share the details.`
    : "Hi, I would like to enquire about planning a premium Kerala or Tamil Nadu trip with Black List Travel Hub.";

  if (customNote && customNote.trim().length > 0) {
    return `${base}\n\nAdditional details: ${customNote.trim()}`;
  }

  return base;
}

export function buildWhatsAppUrl(packageName?: string, customNote?: string): string {
  const number = getWhatsAppBusinessNumber();
  const message = buildPackageWhatsAppMessage(packageName, customNote);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
