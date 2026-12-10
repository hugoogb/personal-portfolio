import { CONTACT } from "@/constants/strings.constants";

declare global {
  interface Window {
    umami?: { track: (event: string, data: Record<string, string>) => void };
  }
}

export const EMAIL_HREF = `mailto:${CONTACT.EMAIL}`;

const CONTACT_METHODS: Record<string, string> = {
  [EMAIL_HREF]: "email",
  [CONTACT.GITHUB]: "github",
  [CONTACT.LINKEDIN]: "linkedin",
};

export const trackLink = (href: string) => {
  const method = CONTACT_METHODS[href];
  if (method) window.umami?.track("contact-click", { method });
  else window.umami?.track("project-click", { url: href });
};
