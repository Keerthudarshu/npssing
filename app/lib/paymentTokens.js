import crypto from "crypto";

function getTokenSecret() {
  return (
    process.env.RAZORPAY_KEY_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    "nps-singanayakanahalli-payment-token-secret"
  );
}

export function generatePaymentToken(recordId, expiresInHours = 72) {
  const secret = getTokenSecret();
  const expiresAt = Date.now() + expiresInHours * 60 * 60 * 1000;
  const payload = `${recordId}:${expiresAt}`;
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  return Buffer.from(`${payload}:${signature}`).toString("base64url");
}

export function verifyPaymentToken(token) {
  try {
    const secret = getTokenSecret();

    if (!token || typeof token !== "string") {
      return { valid: false, error: "Missing or invalid payment token" };
    }

    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");

    if (parts.length !== 3) {
      return { valid: false, error: "Malformed payment token structure" };
    }

    const [recordId, expiresAtStr, signature] = parts;
    const expiresAt = parseInt(expiresAtStr, 10);

    if (isNaN(expiresAt)) {
      return { valid: false, error: "Invalid expiration timestamp in token" };
    }

    if (Date.now() > expiresAt) {
      return {
        valid: false,
        expired: true,
        error: "This payment link has expired. Please contact admissions.",
      };
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${recordId}:${expiresAtStr}`)
      .digest("hex");

    const sigBuf = Buffer.from(signature);
    const expBuf = Buffer.from(expectedSignature);

    if (
      sigBuf.length !== expBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expBuf)
    ) {
      return { valid: false, error: "Invalid signature. Token has been tampered with." };
    }

    return { valid: true, recordId, expiresAt };
  } catch (err) {
    return { valid: false, error: err.message || "Failed to parse token" };
  }
}
