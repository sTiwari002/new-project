"use client";
import { useState } from "react";
import { X, Expand } from "lucide-react";
import type { GalleryImage } from "@/lib/types";
import Image from "next/image";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
    const [active, setActive] = useState<GalleryImage | null>(null);
    if (!images.length) return <div className="empty-state"><span className="empty-icon">✧</span><h3>दिव्य स्मृतियाँ यहाँ दिखाई देंगी</h3><p>प्रबंधक द्वारा फोटो अपलोड करने पर गैलरी में दिखाई जाएगी।</p><a className="text-link" href="/admin/login">प्रबंधक प्रवेश →</a></div>;
    return <><div className="gallery-grid">{images.map((image, index) => <button className={`gallery-tile gallery-tile-${index % 5}`} key={image.id} onClick={() => setActive(image)} aria-label={`फोटो देखें: ${image.title}`}><Image src={image.image_url} alt={image.title} fill sizes="(max-width:560px) 50vw, (max-width:900px) 33vw, 25vw" unoptimized className="gallery-image" /> <span className="gallery-caption"><small>{image.category}</small><b>{image.title}</b><Expand size={18} /></span></button>)}</div>{active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}><button className="lightbox-close" aria-label="फोटो बंद करें"><X /></button><Image src={active.image_url} alt={active.title} width={1000} height={800} unoptimized className="lightbox-image" onClick={(event) => event.stopPropagation()} /><p>{active.title} <span>· {active.category}</span></p></div>}</>;
}
