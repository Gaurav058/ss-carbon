export type ClassValue = string | number | boolean | undefined | null | ClassValue[];

function flattenClasses(input: ClassValue): string[] {
  if (!input) return [];
  if (typeof input === "string" || typeof input === "number") {
    return [String(input)];
  }
  if (Array.isArray(input)) {
    return input.flatMap(flattenClasses);
  }
  return [];
}

export function cn(...inputs: ClassValue[]): string {
  return inputs.flatMap(flattenClasses).filter(Boolean).join(" ");
}

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber = "919829011870"
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encoded}`;
}
