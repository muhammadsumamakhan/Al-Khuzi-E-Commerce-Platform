import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export const PRODUCT_IMAGES_BUCKET = "product-images";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export async function uploadStoreImage(
  file: File,
  folder: "products" | "categories" = "products"
): Promise<{ url?: string; error?: string }> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      error: "Only JPG, PNG, WEBP, or AVIF images are supported.",
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      error: "Image size must be 5MB or smaller.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase is not connected yet. Add your Supabase URL and Anon Key in .env.local to upload images.",
    };
  }

  try {
    const supabase = createClient();
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeName = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 9)}.${ext}`;
    const filePath = `${folder}/${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      return {
        error:
          uploadError.message ||
          "Upload failed. Make sure the 'product-images' bucket exists and you are logged in as Admin.",
      };
    }

    const { data } = supabase.storage
      .from(PRODUCT_IMAGES_BUCKET)
      .getPublicUrl(filePath);

    return { url: data.publicUrl };
  } catch (err: any) {
    return { error: err?.message || "Unexpected error while uploading image." };
  }
}

export async function deleteStoreImage(publicUrl: string): Promise<void> {
  if (!isSupabaseConfigured() || !publicUrl) return;
  try {
    const marker = `/object/public/${PRODUCT_IMAGES_BUCKET}/`;
    const idx = publicUrl.indexOf(marker);
    if (idx === -1) return;

    const filePath = decodeURIComponent(
      publicUrl.substring(idx + marker.length)
    );
    const supabase = createClient();
    await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove([filePath]);
  } catch (err) {
    console.warn("Could not delete storage image:", err);
  }
}
