window.FORMIFY_SUPABASE_CONFIG = {
  url: "https://vgxjwutyxrbqvnurwxte.supabase.co",
  anonKey: "sb_publishable_1SXcJ9qTFrt74zVrfUyTrQ_lNUSPgiD"
};
const SUPABASE_URL = window.FORMIFY_SUPABASE_CONFIG.url.replace(/\/+$/, "");
const PRODUCT_IMAGES_BUCKET = "product-images";

window.createFormifySupabaseClient = function () {
  const { url, anonKey } = window.FORMIFY_SUPABASE_CONFIG;
  if (!url || !anonKey) return null;

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    throw new Error("Supabase JS did not load.");
  }

  return window.supabase.createClient(url, anonKey);
};

window.getFormifyProductImageStoragePath = function (imageValue) {
  const value = typeof imageValue === "string" ? imageValue.trim() : "";
  if (!value) return "";
  if (!/^https?:\/\//i.test(value)) return value.replace(/^\/+/, "");

  const imageUrl = new URL(value);
  const projectUrl = new URL(SUPABASE_URL);
  const bucketPrefix = `/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/`;
  if (
    imageUrl.protocol !== "https:" ||
    imageUrl.origin !== projectUrl.origin ||
    !imageUrl.pathname.startsWith(bucketPrefix)
  ) {
    throw new Error("Product image URL must be in this project's public product-images bucket.");
  }

  const path = decodeURIComponent(imageUrl.pathname.slice(bucketPrefix.length));
  if (!path) throw new Error("Product image URL is missing its storage path.");
  return path;
};

window.publicImage = function (imageValue) {
  const value = typeof imageValue === "string" ? imageValue.trim() : "";
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) {
    const imageUrl = new URL(value);
    const projectUrl = new URL(SUPABASE_URL);
    const bucketPrefix = `/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/`;
    if (
      imageUrl.protocol !== "https:" ||
      imageUrl.origin !== projectUrl.origin ||
      !imageUrl.pathname.startsWith(bucketPrefix)
    ) {
      throw new Error("Product image URL must be in this project's public product-images bucket.");
    }
    return imageUrl.href;
  }

  const path = value.replace(/^\/+/, "");
  // Guide and offline catalog images are served from the site, not Supabase Storage.
  if (!path || path.startsWith("images/")) return path;
  return `${SUPABASE_URL}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/${path}`;
};
