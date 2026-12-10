import { trackLink } from "@/utils/trackLink";

export const startLinkClicks = () => {
  document.addEventListener("click", (e) => {
    const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
    const href = link?.getAttribute("href");
    if (href && /^(https?|mailto):/.test(href)) trackLink(href);
  });
};
