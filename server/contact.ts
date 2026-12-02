export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
  website?: string;
};

export function validateContactSubmission(value: unknown): ContactSubmission | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  if (typeof input.name !== "string" || typeof input.email !== "string" || typeof input.message !== "string") return null;

  const name = input.name.trim().replace(/[\r\n]+/g, " ");
  const email = input.email.trim();
  const message = input.message.trim();
  const website = typeof input.website === "string" ? input.website.trim() : "";
  if (name.length < 1 || name.length > 100) return null;
  if (email.length < 3 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (message.length < 1 || message.length > 5000) return null;
  return { name, email, message, website };
}
