/**
 * SPI Application Configuration
 * Central place for configurable values. Fill placeholders when real data is available.
 */
const OFFICIAL_WHATSAPP = '6281246906335';

export const SPI_CONFIG = {
  /** Verified SPI WhatsApp contact. */
  WHATSAPP_NUMBER: OFFICIAL_WHATSAPP,
  WHATSAPP_PREFILLED_MESSAGE: 'Halo SPI, saya ingin mengetahui lebih lanjut tentang program dan Trial Gratis SPI.',

  /** External APIs. */
  SPI_API_BASE_URL: import.meta.env.VITE_SPI_API_BASE_URL
    || (import.meta.env.DEV
      ? 'http://localhost:8000/api/v1'
      : 'https://api.spidigitalsystem.com/api/v1'),

  /** Contact — verified SPI public email */
  EMAIL: 'informasi@sekolahprogrammingindonesia.com',
  /** Inbox for job applications and partnership enquiries (temporary application email CAREER-01). */
  INFO_EMAIL: 'spijakarta.official@gmail.com',
  PHONE: '',

  /**
   * Apps Script Web App for Gerakan AI Literacy registration (see apps-script/README.md).
   * Set VITE_AI_LITERACY_API_URL at build time.
   */
  AI_LITERACY_API_URL: import.meta.env.VITE_AI_LITERACY_API_URL || '',
  /** WhatsApp group for Gerakan AI Literacy, shown after registration. */
  AI_LITERACY_WA_GROUP_URL: import.meta.env.VITE_AI_LITERACY_WA_GROUP_URL || 'https://chat.whatsapp.com/IVpKIzKRqrqLcrKRzd0KT7?s=cl&p=a&mlu=4&ilr=4&iam=0',

  /**
   * Official SPI WhatsApp number that receives Freelance Marketing Partner confirmations (digits only, country code first).
   * Defaults to the verified SPI number above. Set VITE_PARTNER_WHATSAPP_NUMBER to use a different one.
   * If it is empty or invalid the page shows an explanation instead of a broken link.
   */
  PARTNER_WHATSAPP_NUMBER: import.meta.env.VITE_PARTNER_WHATSAPP_NUMBER || OFFICIAL_WHATSAPP,

  /**
   * Google Apps Script Web App that stores Hour of Code 2026 registrations in the management spreadsheet
   * (see apps-script/hour-of-code-registration.gs and apps-script/README.md). VITE_HOC_API_URL overrides it at build time.
   * The address is public by design (the browser calls it); the script itself validates, de-duplicates and only appends rows.
   */
  HOC_API_URL: import.meta.env.VITE_HOC_API_URL || 'https://script.google.com/macros/s/AKfycbzBJlywx9wMNHIydu46yiG5Co3UWetgaq2bhO14kjgGde7pquLL6ZHzvBGLOC5-8RD6/exec',

  /**
   * SPI Holiday Program 2026 registration: the address of its own Apps Script web app (apps-script/holiday-registration.gs),
   * separate from Hour of Code. VITE_HOLIDAY_API_URL overrides it; if it is empty, the form shows a WhatsApp button instead.
   * It is public by design (the browser calls it); the script validates, de-duplicates and only appends rows.
   */
  /**
   * Free ebook "Berpikir Seperti Programmer": address of its own Apps Script web app (apps-script/ebook-delivery.gs),
   * which saves the request in the spreadsheet and emails the PDF. Until it is set, the page offers WhatsApp instead.
   */
  EBOOK_API_URL: import.meta.env.VITE_EBOOK_API_URL || '',

  HOLIDAY_API_URL:
    import.meta.env.VITE_HOLIDAY_API_URL ||
    'https://script.google.com/macros/s/AKfycbzeYUnHbgLuKvOojsW1GNl1qy2O7KkKb5w_Yo2rVDSNCE_9YfjQp7BS4ieUniGsCnBE/exec',

  /**
   * Click and visit counter: the address of its own Apps Script web app (apps-script/click-tracker.gs).
   * Only counts are sent (see src/features/analytics/clickTracker.ts). Empty means nothing is counted.
   */
  CLICK_TRACKER_URL: import.meta.env.VITE_CLICK_TRACKER_URL || '',

  /** Google Sheets Web App URL for registration form submissions */
  GOOGLE_SHEETS_SCRIPT_URL: import.meta.env.VITE_GOOGLE_SHEETS_URL || 'https://script.google.com/macros/s/AKfycbyfDSJhH_8VSA6txBcLdvm5LayzGxckaKwM-01fLpFpukbEcOYpQY3afB0gm7OMKhQ/exec',
} as const;
