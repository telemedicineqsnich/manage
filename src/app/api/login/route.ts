import { NextResponse } from "next/server";
import { createHmac } from "crypto";
import { USERS } from "@/lib/users";

const SESSION_DURATION = 60 * 60 * 1000; // 1 ชั่วโมง

const passwordMap: Record<string, string | undefined> = {
  user1: process.env.USER_1_PASSWORD,
  user2: process.env.USER_2_PASSWORD,
  user3: process.env.USER_3_PASSWORD,
  user4: process.env.USER_4_PASSWORD,
  user5: process.env.USER_5_PASSWORD,
  user6: process.env.USER_6_PASSWORD,
};

export async function POST(req: Request) {
  try {
    const { userId, password } = await req.json();

    if (!userId || !password) {
      return NextResponse.json(
        { error: "กรุณากรอกข้อมูลให้ครบ" },
        { status: 400 }
      );
    }

    const user = USERS.find((u) => u.id === userId);
    const correctPassword = passwordMap[userId];
    const secret = process.env.AUTH_SECRET;

    if (!user || !correctPassword || password !== correctPassword) {
      return NextResponse.json(
        { error: "ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง" },
        { status: 401 }
      );
    }

    if (!secret) {
      return NextResponse.json(
        { error: "ระบบยังไม่ได้ตั้งค่า AUTH_SECRET" },
        { status: 500 }
      );
    }

    const expires = Date.now() + SESSION_DURATION;
    const payload = `${user.id}.${expires}`;
    const signature = createHmac("sha256", secret)
      .update(payload)
      .digest("hex");
    const token = `${payload}.${signature}`;

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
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
      { error: "เกิดข้อผิดพลาดในระบบ" },
      { status: 500 }
    );
  }
}
