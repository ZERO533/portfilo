import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const resumePath = path.join(process.cwd(), "public", "Arijit_Biodata.pdf");
  const file = await readFile(resumePath);

  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Arijit_Biodata.pdf"',
      "Cache-Control": "public, max-age=31536000, immutable"
    }
  });
}
