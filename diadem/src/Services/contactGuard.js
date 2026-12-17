import Tesseract from "tesseract.js";

const SOCIAL_MEDIA_REGEX =
  /\b(whatsapp|whats\s*app|watsapp|wa\.me|telegram|t\.me|instagram|insta|ig|facebook|fb|twitter|x\.com|tiktok|tik\s*tok|snapchat|snap|linkedin|youtube|youtu\.be|threads|wechat|messenger|signal|viber|imo)\b/i;

const BANK_AND_BYPASS_REGEX =
  /\b(account\s*no|account\s*number|acct\s*no|acct|iban|routing|sort\s*code|opay|palmpay|moniepoint|kuda|gtbank|gtb|zenith|access\s*bank|uba|first\s*bank|fcmb|fidelity|sterling|union\s*bank|wema|alat|polaris|stanbic|ecobank|keystone|heritage|providus|call\s*me|text\s*me|dm\s*me|inbox\s*me|reach\s*me\s*on|my\s*number|my\s*line|phone\s*number)\b/i;

export function detectContactLeak(rawText = "") {
  const text = String(rawText || "");
  const digitsOnly = text.replace(/\D/g, "");
  const compact = text.replace(/[\s\-()._]/g, "");

  // 1. Block Nigerian phone numbers (+234..., 234..., 070/080/081/090/091...)
  const nigerianPhone = /(\+?234|0)[789][01]\d{8}/;
  // 2. Block any 10-digit NUBAN bank account number or 7+ consecutive digits
  const longDigitSequence = /\d{7,}/;
  // 3. Block emails & URLs
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const urlPattern = /(https?:\/\/|www\.|\.com|\.ng|\.org|\.net|\.io|\.me)/i;
  // 4. Block social media @usernames (e.g. @chinedu_lagos)
  const socialHandlePattern = /(^|\s)@[a-zA-Z0-9._]{2,}/;

  if (nigerianPhone.test(compact) || longDigitSequence.test(digitsOnly)) {
    return "Blocked: Phone numbers and bank account numbers are strictly prohibited on Diadem.";
  }
  if (emailPattern.test(text) || urlPattern.test(text)) {
    return "Blocked: Email addresses and external links are not allowed on Diadem.";
  }
  if (socialHandlePattern.test(text) || SOCIAL_MEDIA_REGEX.test(text)) {
    return "Blocked: Social media names and @usernames (WhatsApp, Instagram, Telegram, TikTok, Facebook, X, etc.) are not allowed on Diadem.";
  }
  if (BANK_AND_BYPASS_REGEX.test(text)) {
    return "Blocked: Sharing bank details or requesting off-platform contact is prohibited. Use Diadem Escrow and Diadem Voice/Video Call.";
  }
  return null;
}

export async function scanImageForContactDetails(imageFile) {
  try {
    // Reject screenshots by filename immediately
    if (/screenshot|screen_shot|whatsapp|instagram|telegram|facebook|receipt|transfer/i.test(imageFile.name)) {
      return "Blocked Image: Screenshots and payment receipts cannot be shared in chat. Only clear property photos are allowed.";
    }

    // Run OCR text extraction on the image
    const result = await Tesseract.recognize(imageFile, "eng");
    const extractedText = result?.data?.text || "";

    const leakReason = detectContactLeak(extractedText);
    if (leakReason) {
      return `Blocked Image: ${leakReason.replace("Blocked: ", "")}`;
    }

    // Extra strict check for images: block if image contains 6+ digits (e.g., partial phone/account number or watermark)
    const imageDigits = extractedText.replace(/\D/g, "");
    if (imageDigits.length >= 6) {
      return "Blocked Image: Numbers/digits detected inside this image (possible phone number or account detail). Please send clean property photos without text or numbers.";
    }

    return null;
  } catch {
    return "Blocked Image: Unable to verify that this image is free of contact details. Please use Diadem Live Video Call to show the property.";
  }
}
