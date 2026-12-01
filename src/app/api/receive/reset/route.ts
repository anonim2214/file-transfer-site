import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handle(req: Request) {
  const url = new URL("/receive", req.url);
  const res = NextResponse.redirect(url, { status: 303 });
  res.cookies.delete("ftrx_session");
  return res;
}

export const GET = handle;
export const POST = handle;
