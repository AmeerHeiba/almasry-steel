/**
 * Client-side Canvas compressor so images uploaded through the Admin Dashboard
 * are automatically resized & converted to crisp WebP (~60–220 KB) before
 * saving directly into Turso (5 GB Free Tier = ~25,000+ images!).
 */
export async function compressAndUploadImage(
  file: File,
  folder = "uploads",
  maxWidth = 1600,
  quality = 0.82
): Promise<{ id: string; url: string; filename: string; sizeBytes: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const targetW = Math.round(bitmap.width * scale);
  const targetH = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  // Keep transparency for PNG logos if needed, else crisp WebP
  ctx.drawImage(bitmap, 0, 0, targetW, targetH);
  bitmap.close();

  const outMime = "image/webp";
  const blob: Blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Compression failed"))),
      outMime,
      quality
    );
  });

  const cleanName = file.name.replace(/\.[^.]+$/, "") + ".webp";
  const formData = new FormData();
  formData.append("file", new File([blob], cleanName, { type: outMime }));
  formData.append("folder", folder);

  const res = await fetch("/api/admin/media", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Upload failed");
  }
  return data;
}
