import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
    const client = await createClient();
    const { data: { user } } = await client.auth.getUser();
    if (!user) redirect("/admin/login");
    const { data, error } = await client.rpc("is_admin");
    if (error) throw new Error(`Unable to verify administrator access: ${error.message}`);
    if (data !== true) return { client, user, isAdmin: false } as const;
    return { client, user, isAdmin: true } as const;
}
