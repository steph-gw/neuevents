import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let password = "";

  try {
    const body = (await request.json()) as { password?: string };
    password = body.password?.trim() ?? "";
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const expected = process.env.CLIENT_PERKS_PASSWORD;
  if (!expected) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  if (password !== expected) {
    // Local preview only: forgive the usual copy-paste extras (the "CLIENT_PERKS_PASSWORD=" label,
    // quotes, invisible characters) and log what differed, without logging the password itself.
    if (process.env.NODE_ENV !== "production") {
      const cleaned = password
        .replace(/[\u200B-\u200D\uFEFF\u00A0]/g, "")
        .replace(/^.*CLIENT_PERKS_PASSWORD\s*=\s*/, "")
        .replace(/^["'`]+|["'`]+$/g, "")
        .trim();
      if (cleaned === expected) return NextResponse.json({ ok: true });
      console.warn(
        `[client-perks] local sign-in rejected: got ${password.length} chars (expected ${expected.length}); ` +
          `contains the password: ${password.includes(expected)}; same ignoring case: ${cleaned.toLowerCase() === expected.toLowerCase()}`,
      );
    }
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
