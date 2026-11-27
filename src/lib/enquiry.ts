import { SITE } from '@/data/site';

export type EnquiryInput = {
  name: string;
  phone: string;
  type?: string;
  loc?: string;
  msg?: string;
  palette?: string;
};

export type EnquiryErrors = Partial<Record<'name' | 'phone' | 'type' | 'loc' | 'msg', string>>;

export type EnquiryRules = {
  requireType?: boolean;
  requireLoc?: boolean;
  requireMsg?: boolean;
  minMsgLength?: number;
};

/** Normalize an Indian mobile input to 10 digits when possible. */
export function normalizeIndianPhone(raw: string): string {
  return raw.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
}

/** Validate client enquiry inputs with consistent rules across CTA and Contact forms. */
export function validateEnquiry(input: EnquiryInput, rules: EnquiryRules = {}): EnquiryErrors {
  const err: EnquiryErrors = {};
  const name = input.name.trim();
  if (!name) {
    err.name = 'Please enter your name.';
  } else if (name.length < 2) {
    err.name = 'Name must be at least 2 characters.';
  } else if (/\d/.test(name)) {
    err.name = 'Name should not contain numbers.';
  }

  const ph = normalizeIndianPhone(input.phone);
  if (!input.phone.trim()) {
    err.phone = 'Please enter your mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(ph)) {
    err.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (rules.requireType && !input.type?.trim()) {
    err.type = 'Choose a project type.';
  }

  const loc = input.loc?.trim() ?? '';
  if (rules.requireLoc && !loc) {
    err.loc = 'Please enter your area or city.';
  } else if (loc && loc.length < 2) {
    err.loc = 'Location must be at least 2 characters.';
  }

  const msg = input.msg?.trim() ?? '';
  const minMsg = rules.minMsgLength ?? 6;
  if (rules.requireMsg && !msg) {
    err.msg = 'Please share a brief note about your space.';
  } else if (msg && msg.length < minMsg) {
    err.msg = `Please enter at least ${minMsg} characters.`;
  }

  return err;
}

/** Format filled enquiry details into a clean WhatsApp Click-to-Chat payload. */
export function formatWhatsAppEnquiry(input: EnquiryInput): string {
  const lines = ['Hello Design Infinity studio,'];
  if (input.name.trim()) lines.push(`Name: ${input.name.trim()}`);
  const ph = normalizeIndianPhone(input.phone);
  if (ph) lines.push(`Mobile: +91 ${ph}`);
  if (input.type?.trim()) lines.push(`Project type: ${input.type.trim()}`);
  if (input.loc?.trim()) lines.push(`Location: ${input.loc.trim()}`);
  if (input.palette?.trim()) lines.push(`Preferred palette: ${input.palette.trim()}`);
  if (input.msg?.trim()) lines.push(`Note: ${input.msg.trim()}`);
  return lines.join('\n');
}

/** Build an encoded WhatsApp API redirect link with optional prefilled text. */
export function buildWhatsAppUrl(text?: string): string {
  const base = SITE.whatsapp;
  const trimmed = text?.trim();
  if (!trimmed) return base;
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}
