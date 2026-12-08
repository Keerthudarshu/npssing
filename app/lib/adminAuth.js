import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "nps_admin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function getSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    "nps-singanayakanahalli-admin-session-secret-2026"
  );
}

export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "npssing@2026",
  };
}

export function verifyAdminCredentials(username, password) {
  const expected = getAdminCredentials();
  const userBuf = Buffer.from(String(username || "").trim());
  const expUserBuf = Buffer.from(expected.username);
  const passBuf = Buffer.from(String(password || ""));
  const expPassBuf = Buffer.from(expected.password);

  const userOk =
    userBuf.length === expUserBuf.length &&
    crypto.timingSafeEqual(userBuf, expUserBuf);
  const passOk =
    passBuf.length === expPassBuf.length &&
    crypto.timingSafeEqual(passBuf, expPassBuf);

  return userOk && passOk;
}

export function createSessionToken(username) {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `${username}:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

export function verifySessionToken(token) {
  try {
    if (!token || typeof token !== "string") return { valid: false };
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return { valid: false };
    const [username, expiresAtStr, sig] = parts;
    const expiresAt = parseInt(expiresAtStr, 10);
    if (isNaN(expiresAt) || Date.now() > expiresAt) return { valid: false };

    const expectedSig = crypto
      .createHmac("sha256", getSecret())
      .update(`${username}:${expiresAtStr}`)
      .digest("hex");

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return { valid: false };
    }

    return { valid: true, username, expiresAt };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const res = verifySessionToken(token);
  return res.valid ? res : null;
}
