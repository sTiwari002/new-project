export type Program = {
    id: string;
    slug: string;
    title: string;
    start_date: string | null;
    end_date: string | null;
    daily_timing: string;
    venue_name: string;
    address: string;
    maps_url: string;
    contact_info: string;
    description: string;
    image_url: string;
    status: "upcoming" | "completed";
    created_at?: string;
};

export type GalleryImage = {
    id: string;
    title: string;
    category: string;
    image_url: string;
    created_at?: string;
};
