import { serve } from "bun";
import path from "path";
import fs from "fs";

const DIST_DIR = path.resolve(import.meta.dir, "dist");
const PORT = Number(process.env.PORT || 3000);

interface InquiryPayload {
  type: "showroom" | "bespoke" | "newsletter";
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
  showroom?: string;
  productName?: string;
  dimensions?: string;
  material?: string;
  notes?: string;
  items?: Array<{ id: string; name: string; finish: string; qty: number }>;
}

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const inMemoryInquiries: Array<InquiryPayload & { id: string; createdAt: string }> = [];

serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    // Health check for Dokploy
    if (url.pathname === "/api/health") {
      return Response.json({ status: "ok", brand: "Atelier Maren", timestamp: new Date().toISOString() });
    }

    // Stateless Inquiry Endpoint (Showroom Appointment & Bespoke Custom Dimension Quotes)
    if (url.pathname === "/api/inquiries" && req.method === "POST") {
      try {
        const body = (await req.json()) as InquiryPayload;
        if (body.type !== "newsletter" && (!body.name || !body.phone)) {
          return Response.json(
            { ok: false, message: "Lütfen ad soyad ve telefon bilgilerinizi eksiksiz girin." },
            { status: 400 }
          );
        }

        const record = {
          ...body,
          id: `MRN-${Date.now().toString(36).toUpperCase()}`,
          createdAt: new Date().toISOString(),
        };

        inMemoryInquiries.unshift(record);
        if (inMemoryInquiries.length > 200) inMemoryInquiries.pop();

        return Response.json({
          ok: true,
          referenceCode: record.id,
          message:
            body.type === "showroom"
              ? "Showroom randevu talebiniz alındı. İç mimar ekibimiz 2 saat içinde onay için ulaşacaktır."
              : body.type === "newsletter"
              ? "Atelier Maren editoryal bültenine kaydınız tamamlandı."
              : "Özel ölçü ve malzeme teklif talebiniz oluşturuldu. Atölye danışmanımız en kısa sürede dönüş yapacaktır.",
        });
      } catch {
        return Response.json({ ok: false, message: "Geçersiz istek formatı." }, { status: 400 });
      }
    }

    // Static file serving from dist/
    let filePath = path.join(DIST_DIR, url.pathname === "/" ? "index.html" : url.pathname);
    if (!filePath.startsWith(DIST_DIR)) {
      return new Response("Forbidden", { status: 403 });
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      const headers: Record<string, string> = {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      };
      if (url.pathname.startsWith("/assets/")) {
        headers["Cache-Control"] = "public, max-age=31536000, immutable";
      }
      return new Response(Bun.file(filePath), { headers });
    }

    // Clean URL SPA fallback
    const indexHtml = path.join(DIST_DIR, "index.html");
    if (fs.existsSync(indexHtml)) {
      return new Response(Bun.file(indexHtml), {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-cache",
        },
      });
    }

    return new Response("Atelier Maren build artifacts not found. Run `bun run build`.", { status: 503 });
  },
});

console.log(`Atelier Maren production server listening on http://0.0.0.0:${PORT}`);
