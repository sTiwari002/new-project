"use client";
import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download } from "lucide-react";

export function QRDownload({ value, label = "Download QR code", size = 180 }: { value: string; label?: string; size?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    function download() {
        const canvas = ref.current?.querySelector("canvas");
        if (!canvas) return;
        const link = document.createElement("a");
        link.download = "bhagwat-live-qr.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    }
    if (!value) return <div className="qr-empty">QR available once a valid destination is configured.</div>;
    return <div className="qr-block"><div className="qr-canvas" ref={ref}><QRCodeCanvas value={value} size={size} level="H" includeMargin bgColor="#fffdf9" fgColor="#382b20" /></div><button type="button" className="btn btn-outline qr-download" onClick={download}><Download size={15} />{label}</button></div>;
}
