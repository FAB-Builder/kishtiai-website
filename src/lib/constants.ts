/** PagePilot tenant that serves the CMS pages (privacy, terms and any page built in PagePilot). */
export const PAGEPILOT_TENANT_ID = "6b18555fe672a80960afdddb";
export const AHD_HOST = `https://pagepilot.fabbuilder.com/api/tenant/${PAGEPILOT_TENANT_ID}`;

export const API_HOST = "https://cs.fabbuilder.com";

/**
 * CRM tenant that receives "Contact us" leads.
 * TODO: still the OYB CRM tenant copied from OYB-WEBSITE; replace with the Kisti AI CRM tenant.
 */
export const LEAD_TENANT_ID = "69a9645ba03cc092c3b0de23";
export const LEAD_API = `${API_HOST}/api/tenant/${LEAD_TENANT_ID}/lead`;

/** TODO: confirm the Kisti AI booking link. Copied from OYB-WEBSITE. */
export const CALENDLY_URL = "https://calendly.com/ishaan/30min?hide_event_type_details=1&hide_gdpr_banner=1";

export const BRAND_NAME = "Kisti AI";
export const BRAND_TAGLINE = "Your expertise, always on";
/** TODO: confirm the production domain and support mailbox. */
export const SITE_URL = "https://kisti.ai";
export const SUPPORT_EMAIL = "support@kisti.ai";
