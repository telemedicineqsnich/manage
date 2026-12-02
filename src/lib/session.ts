
import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import { USERS } from "@/lib/users";

const COOKIE_NAME = "telemed_session";

function sign(value: string) {
  return createHmac("sha256", process.env.AUTH_SECRET!)
    .update(value)
    .digest("hex");
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [userId, expiresText, signature] = parts;
  const expires = Number(expiresText);

  if (!Number.isFinite(expires) || expires <= Date.now()) return null;

  const payload = `${userId}.${expiresText}`;
  const expected = sign(payload);

  try {
    const sigBuffer = Buffer.from(signature, "hex");
    const expectedBuffer = Buffer.from(expected, "hex");

    if (
      sigBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(sigBuffer, expectedBuffer)
    ) {
      return null;
    }
  } catch {
    return null;
  }

  const user = USERS.find((u) => u.id === userId);
  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    avatar: user.avatar,
  };
}
