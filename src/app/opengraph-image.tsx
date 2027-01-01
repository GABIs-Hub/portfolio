import { createShareImage, ogSize } from "@/lib/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name}, ${siteConfig.role.toLowerCase()}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createShareImage({
    eyebrow: siteConfig.role,
    title: siteConfig.name,
    description: "Flutter apps for small businesses, and the web systems behind them.",
    showPhones: true,
  });
}
