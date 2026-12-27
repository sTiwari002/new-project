import { createClient } from "@/lib/supabase/server";
import type { GalleryImage, Program } from "@/lib/types";

export async function getPrograms(): Promise<Program[]> {
    try {
        const db = await createClient();
        const { data, error } = await db.from("programs").select("*").order("start_date", { ascending: true });
        if (error) return [];
        return (data || []) as Program[];
    } catch { return []; }
}

export async function getProgram(slug: string): Promise<Program | null> {
    try {
        const db = await createClient();
        const { data, error } = await db.from("programs").select("*").eq("slug", slug).maybeSingle();
        if (error || !data) return null;
        return data as Program;
    } catch { return null; }
}

export async function getGallery(): Promise<GalleryImage[]> {
    try {
        const db = await createClient();
        const { data, error } = await db.from("gallery").select("*").order("created_at", { ascending: false });
        if (error) return [];
        return (data || []) as GalleryImage[];
    } catch { return []; }
}

export async function getSettings(): Promise<Record<string, string>> {
    try {
        const db = await createClient();
        const { data, error } = await db.from("site_settings").select("key,value");
        if (error) return {};
        return Object.fromEntries((data || []).map((item) => [item.key, String(item.value ?? "")])) as Record<string, string>;
    } catch { return {}; }
}
