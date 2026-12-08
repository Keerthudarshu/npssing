import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req) {
  try {
    const { phone, otp, sessionToken } = await req.json();

    const cleanOtp = otp ? otp.toString().trim() : "";
    const cleanPhone = phone ? phone.toString().replace(/\D/g, "") : "";

    if (!cleanOtp || cleanOtp.length !== 6) {
      return NextResponse.json(
        { error: "Please enter the 6-digit OTP received on WhatsApp." },
        { status: 400 }
      );
    }

    if (!sessionToken) {
      return NextResponse.json(
        { error: "Session expired or missing. Please click 'Resend OTP'." },
        { status: 400 }
      );
    }

    const interaktKey = process.env.INTERAKT_KEY;
    if (!interaktKey) {
      return NextResponse.json(
        { error: "WhatsApp OTP service is not configured. Missing secret key." },
        { status: 500 }
      );
    }

    // Split and validate token structure: phone.expiresAt.tokenHash
    const tokenParts = sessionToken.split(".");
    if (tokenParts.length !== 3) {
      return NextResponse.json(
        { error: "Invalid session token. Please request a new OTP." },
        { status: 400 }
      );
    }

    const [tokenPhone, expiresAtStr, tokenHash] = tokenParts;

    if (tokenPhone !== cleanPhone) {
      return NextResponse.json(
        { error: "Phone number mismatch. Please request a new OTP for this number." },
        { status: 400 }
      );
    }

    const expiresAt = parseInt(expiresAtStr, 10);
    if (isNaN(expiresAt) || Date.now() > expiresAt) {
      return NextResponse.json(
        { error: "This OTP has expired. Please click 'Resend OTP'." },
        { status: 400 }
      );
    }

    // Compute expected HMAC hash
    const expectedHash = crypto
      .createHmac("sha256", interaktKey)
      .update(`${cleanPhone}:${cleanOtp}:${expiresAt}`)
      .digest("hex");

    const tokenBuf = Buffer.from(tokenHash, "hex");
    const expectedBuf = Buffer.from(expectedHash, "hex");

    if (
      tokenBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(tokenBuf, expectedBuf)
    ) {
      return NextResponse.json(
        { error: "Incorrect OTP entered. Please try again." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Mobile number verified successfully!",
    });
  } catch (err) {
    console.error("Error in /api/otp/verify:", err);
    return NextResponse.json(
      { error: "Internal server error occurred while verifying OTP." },
      { status: 500 }
    );
  }
}
