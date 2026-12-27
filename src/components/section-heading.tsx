export function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
    return <div className={light ? "section-heading section-heading-light" : "section-heading"}><span className="eyebrow">{eyebrow}</span><h2 className="section-title">{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>;
}
