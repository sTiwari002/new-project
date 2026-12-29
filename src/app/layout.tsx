import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getSettings } from "@/lib/data";
import { site } from "@/lib/site";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bhagwat.live"),
    title: { default: "श्रीमद्भागवत कथा | Bhagwat.live", template: "%s | Bhagwat.live" },
    description: "श्रीमद्भागवत कथा, भजन संध्या और श्रीकृष्ण लीला पर आध्यात्मिक आयोजनों की जानकारी।",
    openGraph: { title: "श्रीमद्भागवत कथा | Bhagwat.live", description: "भक्ति, ज्ञान और दिव्य संगति", type: "website" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const settings = await getSettings();
    return <html lang="hi"><body><Header siteName={settings.site_name || site.name} /><main>{children}</main><Footer siteName={settings.site_name || site.name} contactPhone={settings.contact_phone || site.contactPhone} instagram={settings.instagram_url || site.instagram} youtube={settings.youtube_url || site.youtube} facebook={settings.facebook_url || site.facebook} /></body></html>;
}
