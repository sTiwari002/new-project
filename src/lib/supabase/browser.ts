import { createBrowserClient } from "@supabase/ssr";

function getSupabaseConfig() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
        throw new Error("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and a publishable or anon key.");
    }
    try {
        const parsedUrl = new URL(url);
        if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
            throw new Error("Supabase URL must use HTTP or HTTPS.");
        }
    } catch {
        throw new Error("Supabase is not configured. Set a valid HTTP(S) project URL.");
    }
    return { url, key };
}

export function createClient() {
    const { url, key } = getSupabaseConfig();
    return createBrowserClient(url, key);
}