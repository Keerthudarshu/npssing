import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req) {
  try {
    const { phone } = await req.json();

    // 1. Validate 10-digit Indian phone number
    const cleanPhone = phone ? phone.toString().replace(/\D/g, "") : "";
    if (!cleanPhone || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const interaktKey = process.env.INTERAKT_KEY;
    if (!interaktKey) {
      console.error("INTERAKT_KEY is not defined in process.env");
      return NextResponse.json(
        { error: "WhatsApp OTP service is not configured. Please contact administrator." },
        { status: 500 }
      );
    }

    const templateName = process.env.OTP_CODE_NAME || "otp_waba";

    // 2. Generate secure 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();

    // 3. Expiration: 10 minutes
    const expiresAt = Date.now() + 10 * 60 * 1000;

    // 4. Create stateless signed HMAC session token
    const tokenHash = crypto
      .createHmac("sha256", interaktKey)
      .update(`${cleanPhone}:${otp}:${expiresAt}`)
      .digest("hex");
    const sessionToken = `${cleanPhone}.${expiresAt}.${tokenHash}`;

    // 5. Build Interakt API request
    const authHeader = interaktKey.startsWith("Basic ")
      ? interaktKey
      : `Basic ${interaktKey.trim()}`;

    const interaktPayload = {
      countryCode: "+91",
      phoneNumber: cleanPhone,
      type: "Template",
      template: {
        name: templateName,
        languageCode: "en",
        bodyValues: [otp],
        buttonValues: {
          "0": [otp],
        },
      },
    };

    const res = await fetch("https://api.interakt.ai/v1/public/message/", {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(interaktPayload),
    });

    const data = await res.json();

    if (!res.ok || (data.result === false && !data.id)) {
      console.error("Interakt Send OTP Error:", data);
      return NextResponse.json(
        {
          error:
            data.message ||
            data.error ||
            "Failed to send OTP via WhatsApp. Please try again.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      sessionToken,
      message: `OTP sent successfully via WhatsApp to +91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`,
    });
  } catch (err) {
    console.error("Error in /api/otp/send:", err);
    return NextResponse.json(
      { error: "Internal server error occurred while sending OTP." },
      { status: 500 }
    );
  }
}
