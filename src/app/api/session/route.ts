import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { USERS } from "@/lib/users";

const IDLE_TIMEOUT = 60 * 60 * 1000;

function sign(payload: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not configured");

  return createHmac("sha256", secret).update(payload).digest("hex");
}

function unauthorized() {
  const response = NextResponse.json({ authenticated: false }, { status: 401 });
  response.cookies.set("telemed_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}

function readSession(req: NextRequest) {
  const token = req.cookies.get("telemed_session")?.value;
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [userId, expiresText, signature] = parts;
  const expires = Number(expiresText);
  if (!userId || !Number.isFinite(expires) || Date.now() > expires) return null;

  const payload = `${userId}.${expires}`;
  const expected = sign(payload);
  const actualBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");

  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return null;
  }

  const user = USERS.find((item) => item.id === userId);
  if (!user) return null;

  return { user, expires };
}

export async function GET(req: NextRequest) {
  try {
    const session = readSession(req);
    if (!session) return unauthorized();

    return NextResponse.json({
      authenticated: true,
      user: {
        id: session.user.id,
        name: session.user.name,
        avatar: session.user.avatar,
      },
      expiresAt: session.expires,
    });
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "เกิดข้อผิดพลาดในการตรวจสอบ Session" },
      { status: 500 }
    );
  }
}

// เรียกใช้เมื่อผู้ใช้มี Activity เพื่อเลื่อนเวลาหมดอายุออกไปอีก 1 ชั่วโมง
export async function POST(req: NextRequest) {
  try {
    const session = readSession(req);
    if (!session) return unauthorized();

    const expires = Date.now() + IDLE_TIMEOUT;
    const payload = `${session.user.id}.${expires}`;
    const token = `${payload}.${sign(payload)}`;

    const response = NextResponse.json({
      authenticated: true,
      expiresAt: expires,
    });

    response.cookies.set("telemed_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "เกิดข้อผิดพลาดในการต่ออายุ Session" },
      { status: 500 }
    );
  }
}
