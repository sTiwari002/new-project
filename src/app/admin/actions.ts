"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ActionState = { message: string; ok: boolean };
async function adminClient() {
    const client = await createClient();
    const { data: { user } } = await client.auth.getUser();
    if (!user) throw new Error("Please sign in again.");
    const { data, error } = await client.rpc("is_admin");
    if (error) throw new Error(`Unable to verify administrator access: ${error.message}`);
    if (data !== true) throw new Error("Administrator permission required.");
    return client;
}
function text(form: FormData, key: string) { return String(form.get(key) || "").trim(); }
async function uploadMedia(client: Awaited<ReturnType<typeof adminClient>>, file: FormDataEntryValue | null) {
    if (!(file instanceof File) || file.size === 0) return "";
    if (file.size > 8 * 1024 * 1024) throw new Error("Images must be smaller than 8 MB.");
    if (!file.type.startsWith("image/") || !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) throw new Error("Upload a JPG, PNG, WebP or AVIF image.");
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-90);
    const path = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;
    const { error } = await client.storage.from("site-media").upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return client.storage.from("site-media").getPublicUrl(path).data.publicUrl;
}
export async function saveProgram(_: ActionState, form: FormData): Promise<ActionState> {
    try {
        const client = await adminClient();
        const title = text(form, "title");
        const slug = text(form, "slug").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
        if (!title || !slug) throw new Error("Program title and URL slug are required.");
        const uploaded = await uploadMedia(client, form.get("image"));
        const record = { title, slug, start_date: text(form, "start_date") || null, end_date: text(form, "end_date") || null, daily_timing: text(form, "daily_timing"), venue_name: text(form, "venue_name"), address: text(form, "address"), maps_url: text(form, "maps_url"), contact_info: text(form, "contact_info"), description: text(form, "description"), image_url: uploaded || text(form, "image_url"), status: text(form, "status") === "completed" ? "completed" : "upcoming" };
        const id = text(form, "id");
        const result = id
            ? await client.from("programs").update(record).eq("id", id).select("id").maybeSingle()
            : await client.from("programs").insert(record).select("id").single();
        if (result.error) throw result.error;
        if (!result.data) throw new Error("The program was not found or could not be saved.");
        revalidatePath("/"); revalidatePath("/events"); revalidatePath("/schedule");
        return { ok: true, message: "कार्यक्रम सफलतापूर्वक सहेजा गया।" };
    } catch (error) { return { ok: false, message: error instanceof Error ? error.message : "Unable to save program." }; }
}
export async function deleteProgram(form: FormData): Promise<void> {
    const client = await adminClient();
    const id = text(form, "id");
    if (!id) throw new Error("A program ID is required.");
    const { data, error } = await client.from("programs").delete().eq("id", id).select("id");
    if (error) throw new Error(error.message);
    if (!data.length) throw new Error("The program was not found or could not be deleted.");
    revalidatePath("/"); revalidatePath("/events"); revalidatePath("/schedule");
}
export async function saveGalleryImage(_: ActionState, form: FormData): Promise<ActionState> {
    try {
        const client = await adminClient();
        const imageUrl = await uploadMedia(client, form.get("image"));
        const title = text(form, "title");
        if (!title || !imageUrl) throw new Error("Title and an image upload are required.");
        const { error } = await client.from("gallery").insert({ title, category: text(form, "category") || "Bhagwat Katha", image_url: imageUrl });
        if (error) throw error;
        revalidatePath("/gallery");
        return { ok: true, message: "फोटो गैलरी में सफलतापूर्वक अपलोड हुई।" };
    } catch (error) { return { ok: false, message: error instanceof Error ? error.message : "Unable to upload image." }; }
}
export async function deleteGalleryImage(form: FormData): Promise<void> {
    const client = await adminClient();
    const id = text(form, "id");
    if (!id) throw new Error("A gallery image ID is required.");
    const { data, error } = await client.from("gallery").delete().eq("id", id).select("id");
    if (error) throw new Error(error.message);
    if (!data.length) throw new Error("The gallery image was not found or could not be deleted.");
    revalidatePath("/gallery");
}
export async function saveSettings(_: ActionState, form: FormData): Promise<ActionState> {
    try {
        const client = await adminClient();
        const keys = ["site_name", "homepage_title", "homepage_intro", "hero_image_url", "vachak_name", "contact_phone", "whatsapp_number", "contact_email", "venue_address", "maps_url", "upi_id", "upi_payee_name", "instagram_url", "youtube_url", "facebook_url"];
        const rows = keys.map((key) => ({ key, value: text(form, key) }));
        const { error } = await client.from("site_settings").upsert(rows, { onConflict: "key" });
        if (error) throw error;
        revalidatePath("/"); revalidatePath("/about"); revalidatePath("/contact"); revalidatePath("/donate");
        return { ok: true, message: "वेबसाइट विवरण सफलतापूर्वक सहेजे गए।" };
    } catch (error) { return { ok: false, message: error instanceof Error ? error.message : "Unable to save settings." }; }
}
