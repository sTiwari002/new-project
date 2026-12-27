import type { Metadata } from "next";
import { getGallery } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { GalleryGrid } from "@/components/gallery-grid";
export const metadata: Metadata = { title: "फोटो गैलरी" };

export default async function GalleryPage() {
    const images = await getGallery();
    const categories = ["श्रीमद्भागवत कथा", "भजन संध्या", "धार्मिक आयोजन", "पूजन एवं आरती", "पूर्व कार्यक्रम"];
    return <><section className="page-hero"><div className="container"><span className="eyebrow">दिव्य स्मृतियों का संग्रह</span><h1>फोटो गैलरी</h1><p>कथा, आरती, भजन और भक्त समुदाय के पावन क्षणों की झलक।</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="दिव्य क्षण" title="भक्ति के कुछ दिव्य क्षण" copy="फोटो पर क्लिक करें और पूर्ण आकार में दिव्य स्मृति का दर्शन करें।" /><div className="gallery-categories">{categories.map((category) => <span className="gallery-category" key={category}>{category}</span>)}</div><GalleryGrid images={images} /></div></section></>;
}
