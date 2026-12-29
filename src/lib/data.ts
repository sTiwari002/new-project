import { cache } from "react";
import { createClient, SupabaseConfigurationError } from "@/lib/supabase/server";
import type { GalleryImage, Program } from "@/lib/types";

let configurationWarningLogged = false;

function logConfigurationError(error: SupabaseConfigurationError) {
    if (configurationWarningLogged) return;
    configurationWarningLogged = true;
    console.error(error.message);
}

export const getPrograms = cache(async (): Promise<Program[]> => {
    try {
        const db = await createClient();
        const { data, error } = await db.from("programs").select("*").order("start_date", { ascending: true });
        if (error) throw new Error(`Unable to load programs: ${error.message}`);
        return (data || []) as Program[];
    } catch (error) {
        if (!(error instanceof SupabaseConfigurationError)) throw error;
        logConfigurationError(error);
        return [];
    }
});

export const getProgram = cache(async (slug: string): Promise<Program | null> => {
    try {
        const db = await createClient();
        const { data, error } = await db.from("programs").select("*").eq("slug", slug).maybeSingle();
        if (error) throw new Error(`Unable to load program: ${error.message}`);
        return data as Program | null;
    } catch (error) {
        if (!(error instanceof SupabaseConfigurationError)) throw error;
        logConfigurationError(error);
        return null;
    }
});

export const getGallery = cache(async (): Promise<GalleryImage[]> => {
    try {
        const db = await createClient();
        const { data, error } = await db.from("gallery").select("*").order("created_at", { ascending: false });
        if (error) throw new Error(`Unable to load gallery: ${error.message}`);
        return (data || []) as GalleryImage[];
    } catch (error) {
        if (!(error instanceof SupabaseConfigurationError)) throw error;
        logConfigurationError(error);
        return [];
    }
});

export const getSettings = cache(async (): Promise<Record<string, string>> => {
    try {
        const db = await createClient();
        const { data, error } = await db.from("site_settings").select("key,value");
        if (error) throw new Error(`Unable to load website settings: ${error.message}`);
        return Object.fromEntries((data || []).map((item) => [item.key, String(item.value ?? "")]));
    } catch (error) {
        if (!(error instanceof SupabaseConfigurationError)) throw error;
        logConfigurationError(error);
        return {};
    }
});
