
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";

export async function GET() {
  const user = await getSessionUser();

  return NextResponse.json(
    { authenticated: !!user, user },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
