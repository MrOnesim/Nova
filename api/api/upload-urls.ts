import { randomUUID } from "crypto";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { uploadRequestSchema } from "../src/validation";
import { createUploadUrl } from "../src/b2";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const parsed = uploadRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request", details: parsed.error.flatten() });
    }

    const folder = randomUUID();
    const uploads = await Promise.all(
      parsed.data.files.map(async (f) => {
        const ext = f.name.split(".").pop()?.toLowerCase() || "bin";
        const key = `applications/${folder}/${f.kind}-${randomUUID()}.${ext}`;
        const url = await createUploadUrl(key, f.type, f.size);
        return { kind: f.kind, key, url, name: f.name };
      }),
    );

    return res.status(200).json({ folder, uploads });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
}
