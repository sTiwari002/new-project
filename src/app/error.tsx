"use client";
import { useEffect } from "react";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => { console.error(error); }, [error]);
    return <section className="not-found"><div><span className="eyebrow">Something went wrong</span><h1>We are tending to it.</h1><p>This page could not be loaded. Please try again in a moment.</p><button className="btn btn-primary" onClick={() => reset()}>Try again</button></div></section>;
}
