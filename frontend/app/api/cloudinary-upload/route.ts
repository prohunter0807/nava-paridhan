import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Support both 'file' (single) and 'files' (multiple) field names
    let files: File[] = [];

    // Check for multiple files sent with key 'files'
    const multipleFiles = formData.getAll("files");
    if (multipleFiles.length > 0) {
      files = multipleFiles.filter((f): f is File => f instanceof File);
    }

    // Also check for single file sent with key 'file'
    const singleFile = formData.get("file");
    if (singleFile instanceof File) {
      files.push(singleFile);
    }

    // De-duplicate in case both keys were sent
    const uniqueFiles = files.filter((f) => f.size > 0);

    if (uniqueFiles.length === 0) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate env vars
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset =
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "nava_paridhan";

    if (!cloudName) {
      console.error(
        "[Cloudinary Upload] NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set"
      );
      return NextResponse.json(
        { error: "Cloudinary cloud name not configured" },
        { status: 500 }
      );
    }

    const cloudinaryApiUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
    const uploadedUrls: string[] = [];
    const errors: string[] = [];

    // Upload each file to Cloudinary
    for (const file of uniqueFiles) {
      try {
        // Validate individual file
        if (file.size > 10 * 1024 * 1024) {
          errors.push(`${file.name}: File too large (max 10MB)`);
          continue;
        }

        // Convert to base64 data URI
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const base64 = buffer.toString("base64");
        const dataURI = `data:${file.type};base64,${base64}`;

        // Upload to Cloudinary
        const uploadFormData = new FormData();
        uploadFormData.append("file", dataURI);
        uploadFormData.append("upload_preset", uploadPreset);
        uploadFormData.append("folder", "nava_paridhan/products");

        const cloudRes = await fetch(cloudinaryApiUrl, {
          method: "POST",
          body: uploadFormData,
        });

        if (!cloudRes.ok) {
          const errData = await cloudRes.json().catch(() => ({}));
          console.error(
            `[Cloudinary Upload] Failed for ${file.name}:`,
            errData
          );
          errors.push(`${file.name}: Cloudinary upload failed`);
          continue;
        }

        const cloudData = await cloudRes.json();

        if (cloudData.secure_url) {
          uploadedUrls.push(cloudData.secure_url);
          console.log(
            `[Cloudinary Upload] ✅ ${file.name} → ${cloudData.secure_url}`
          );
        }
      } catch (fileErr: any) {
        console.error(
          `[Cloudinary Upload] Error uploading ${file.name}:`,
          fileErr
        );
        errors.push(`${file.name}: ${fileErr.message}`);
      }
    }

    if (uploadedUrls.length === 0) {
      return NextResponse.json(
        {
          error: "All uploads failed",
          details: errors.join("; "),
        },
        { status: 500 }
      );
    }

    // Return BOTH formats so it works with any frontend code:
    // - 'url' for single-file callers (ProductForm.tsx)
    // - 'urls' for multi-file callers (admin-products-page.tsx)
    return NextResponse.json({
      url: uploadedUrls[0],
      urls: uploadedUrls,
      public_ids: uploadedUrls.map((u) =>
        u.split("/upload/")[1]?.replace(/\.[^.]+$/, "") || ""
      ),
      ...(errors.length > 0 ? { warnings: errors } : {}),
    });
  } catch (error: any) {
    console.error("[Cloudinary Upload] Unexpected error:", error);
    return NextResponse.json(
      { error: "Upload failed", message: error.message },
      { status: 500 }
    );
  }
}