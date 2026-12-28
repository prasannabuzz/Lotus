import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getActive } from "@/lib/content";
import { isDesignId } from "@/lib/designs";
import { isThemeId } from "@/lib/themes";

/**
 * Saves the chosen layout concept and/or colour theme to content/theme.json.
 * Works only on a development machine: a deployed site takes its design
 * from the committed file, so the change goes live with the next release.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Designs can only be applied on a development machine. Commit content/theme.json to release the change." },
      { status: 403 },
    );
  }
  const body = await request.json().catch(() => null);
  const next = { ...getActive() };
  if (body?.design !== undefined) {
    if (!isDesignId(body.design)) return NextResponse.json({ error: "Unknown layout." }, { status: 400 });
    next.design = body.design;
  }
  if (body?.theme !== undefined) {
    if (!isThemeId(body.theme)) return NextResponse.json({ error: "Unknown colour theme." }, { status: 400 });
    next.theme = body.theme;
  }
  if (body?.design === undefined && body?.theme === undefined) {
    return NextResponse.json({ error: "Nothing to apply." }, { status: 400 });
  }
  await fs.writeFile(path.join(process.cwd(), "content", "theme.json"), `${JSON.stringify(next)}\n`);
  return NextResponse.json(next);
}
