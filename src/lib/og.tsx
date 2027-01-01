import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

async function loadScreenshot(name: string) {
  const file = await readFile(join(process.cwd(), "src/assets", name));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}

type ShareImageOptions = {
  eyebrow: string;
  title: string;
  description: string;
  /** Adds the two BizLedger screens on the right. */
  showPhones?: boolean;
};

/** Draws the preview card that LinkedIn, WhatsApp and X show for a shared link. */
export async function createShareImage({ eyebrow, title, description, showPhones }: ShareImageOptions) {
  const phones = showPhones
    ? await Promise.all([loadScreenshot("og-dashboard.jpg"), loadScreenshot("og-new-sale.jpg")])
    : [];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0c0f", color: "#eef0f3", padding: 72, position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: showPhones ? 610 : 1050 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#34d3b8" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#34d3b8", marginRight: 16 }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: title.length > 20 ? 68 : 84, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 30, lineHeight: 1.4, color: "#a6adb8" }}>{description}</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a6adb8" }}>{new URL(siteConfig.url).host}</div>
        </div>
        {phones.map((src, index) => (
          // eslint-disable-next-line @next/next/no-img-element -- next/image can't run inside ImageResponse
          <img key={src.slice(-32)} src={src} alt="" width={232} height={490} style={{ position: "absolute", top: index === 0 ? 70 : 150, left: index === 0 ? 690 : 938, borderRadius: 24, border: "4px solid #2a2f37" }} />
        ))}
      </div>
    ),
    ogSize,
  );
}
