import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Heart, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { getSettings } from "@/lib/data";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "कथा परिचय" };

export default async function AboutPage() {
    const settings = await getSettings();
    const vachak = settings.vachak_name || site.vachak;
    return <><section className="page-hero"><div className="container"><span className="eyebrow">सनातन ज्ञान • अमृतवाणी</span><h1>कथा परिचय</h1><p>श्रीमद्भागवत महापुराण में श्रीकृष्ण लीला, भक्ति, धर्म और आत्मज्ञान का पावन प्रकाश है।</p></div></section>
        <section className="section"><div className="container about-intro"><div><SectionHeading eyebrow="श्रीमद्भागवत महापुराण" title="कथा का दिव्य संदेश" /><p className="section-copy">श्रीमद्भागवत महापुराण सृष्टि, धर्म, प्रेम और भगवान की लीलाओं का अमूल्य ग्रंथ है। इसका श्रवण मन को निर्मल करता है और जीवन में श्रद्धा, त्याग तथा करुणा का भाव जागृत करता है।</p><p className="section-copy">श्रीमद्भागवत कथा श्रवण का उद्देश्य केवल कथा सुनना नहीं, बल्कि श्रीकृष्ण की शिक्षाओं को आचरण में अपनाना है।</p><Link className="btn btn-primary" href="/events">कथा कार्यक्रम देखें <ArrowRight size={16} /></Link></div><div className="about-illustration"><div className="about-orbit orbit-a" /><div className="about-orbit orbit-b" /><div className="about-om">ॐ</div><div className="about-caption">सत्यं परं धीमहि<small>सर्वोच्च सत्य का चिंतन करें</small></div></div></div></section>
        <section className="about-values"><div className="container"><SectionHeading eyebrow="कथा में हम क्यों जुटते हैं" title="आनंदित मन की पावन यात्रा" /><div className="grid-3 values-grid"><article className="value-card"><span><BookOpen /></span><h3>श्रद्धा से श्रवण</h3><p>पवित्र कथाओं को सुनकर जीवन में स्पष्टता और आध्यात्मिक शांति का अनुभव करें।</p></article><article className="value-card"><span><Heart /></span><h3>भक्तिसंगति</h3><p>भजन, प्रसाद और एक-दूसरे के सान्निध्य में आत्मीयता का अनुभव करें।</p></article><article className="value-card"><span><Sparkles /></span><h3>सेवा एवं साधना</h3><p>कथा के संदेश को अपने जीवन में प्रेम, करुणा और विनम्रता के रूप में अपनाएँ।</p></article></div></div></section>
        <section className="section speaker" id="katha-vachak"><div className="container speaker-grid"><div className="speaker-portrait"><div className="portrait-placeholder"><span>ॐ</span><small>कथा वाचक का चित्र</small></div><span className="speaker-badge">कथा वाचक परिचय</span></div><div><span className="eyebrow">कथा वाचक</span><h2 className="section-title">{vachak}</h2><p className="section-copy">कथा वाचक का स्वीकृत परिचय, जीवनदर्शन और चित्र आयोजक द्वारा प्रशासन पैनल में अद्यतन किया जा सकता है।</p><Link className="text-link" href="/contact">कथा वाचक से संबंधित पूछताछ <ArrowRight size={15} /></Link></div></div></section></>;
}
