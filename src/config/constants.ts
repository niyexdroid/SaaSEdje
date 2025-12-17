// Configuration constants converted from dir.php

export const DOMAIN = "https://saas-edje-website-uktcp.ondigitalocean.app/";
export const PUB = "";
export const PVT_IMG_PATH = "/theme/images/inc/";
export const PUB_IMG_PATH = "/theme/images/general/";

// Page routes
export const ABOUT_SAAS = "/about-us";
export const BUSINESS_DEV_CONSULTING_SAAS = "/customer-engagement-automation";
export const BUSINESS_ANALY_CONSULTING_SAAS = "/business-development-workbook";
export const SALES_AI_OPTIMIZATION_SAAS = "/sales-ai-optimization";
export const SAAS_AI_CONSULTATION_SAAS =
  "/empowering-future-saas-and-ai-innovators";
export const SAAS_AI_AC_SAAS = "/booking-meetings-as-a-service";
export const SAAS_AI_SA_SAAS = "/tech-sales-academy-and-job-consulting";
export const SAAS_AI_CC_SAAS = "/techpreneurship-consulting";
export const CONTACT_SAAS = "/contact-us";
export const PRICING_SAAS = "/pricing";
export const TEAM_SAAS = "/team";
export const SUPPORTCENTER_SAAS = "/knowledge-base";
export const REVIEWS_SAAS = "/reviews";
export const HOWITWORKS_SAAS = "/how-it-works";
export const PRIVACYPOLICY_SAAS = "/privacy-policy";
export const TERMS_SAAS = "/terms-of-service";

// External URLs
export const SIGNUP_SAAS = "https://wa.me/16478041399";
export const WHATSAPP_SAAS = "https://wa.me/16478041399";
export const CALENDRY_SAAS =
  "https://calendly.com/saasedje/smbs-profitability-calls";

// Site info
export const COPYRIGHT = "SAaS EDJE";
export const COPYRIGHT_YEAR = new Date().getFullYear();

// Image files
export const FAVICON = "fav-icon.png";
export const LOGO = "logo.png";
export const CONTACT_CA = "contact-ca.jpg";
export const CONTACT_NG = "contact-ngn.jpg";
export const CONTACT = "contact.jpg";
export const PFM = "pfm.jpg";
export const PFW = "pfw.jpg";

// Utility function to check device (mobile/tablet/desktop)
export const getDeviceType = (): "mobile" | "tablet" | "desktop" => {
  if (typeof window === "undefined") return "desktop";

  const userAgent = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;

  if (
    /(tablet|ipad|playbook)|(android(?!.*(mobi|opera mini)))/i.test(userAgent)
  ) {
    return "tablet";
  }

  if (
    /(up.browser|up.link|mmp|symbian|smartphone|midp|wap|phone|android|iemobile)/i.test(
      userAgent
    ) ||
    width < 768
  ) {
    return "mobile";
  }

  return "desktop";
};

// Get logo container class based on device
export const getLogoContainerClass = (
  deviceType: "mobile" | "tablet" | "desktop"
): string => {
  return deviceType === "mobile" || deviceType === "tablet"
    ? "cs-width-100 cs-height-120"
    : "cs-width-150 cs-height-180";
};
