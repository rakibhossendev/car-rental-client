import { Resend } from "resend";
import { env } from "@/config/env-config";

const resend = new Resend(env.RESEND_API_KEY);

interface SendVerificationEmailParams {
  email: string;
  otp: string;
}

export async function sendVerificationOtpEmail({
  email,
  otp,
}: SendVerificationEmailParams) {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DriveFlow Verification Code</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f4f6f9;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
    }
    .container {
      max-width: 520px;
      margin: 40px auto;
      background-color: #ffffff;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
      border: 1px solid #e2e8f0;
    }
    .header {
      background-color: #0f172a;
      padding: 28px 32px;
      text-align: center;
    }
    .brand {
      font-size: 24px;
      font-weight: 800;
      color: #3b82f6;
      letter-spacing: -0.02em;
    }
    .brand-sub {
      font-size: 11px;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      margin-top: 4px;
    }
    .body {
      padding: 32px;
    }
    .title {
      font-size: 20px;
      font-weight: 700;
      margin: 0 0 12px 0;
      color: #0f172a;
    }
    .text {
      font-size: 15px;
      line-height: 1.6;
      color: #475569;
      margin: 0 0 24px 0;
    }
    .otp-box {
      background-color: #f8fafc;
      border: 2px dashed #cbd5e1;
      border-radius: 12px;
      padding: 20px;
      text-align: center;
      margin: 24px 0;
    }
    .otp-code {
      font-size: 36px;
      font-weight: 800;
      letter-spacing: 0.28em;
      color: #0f172a;
      font-family: 'Courier New', monospace;
      margin: 0;
    }
    .expiry {
      font-size: 13px;
      color: #64748b;
      margin-top: 10px;
    }
    .warning {
      background-color: #eff6ff;
      border-left: 4px solid #3b82f6;
      padding: 12px 16px;
      border-radius: 6px;
      font-size: 13px;
      color: #1e40af;
      line-height: 1.5;
      margin-top: 24px;
    }
    .footer {
      background-color: #f8fafc;
      padding: 20px 32px;
      text-align: center;
      font-size: 12px;
      color: #94a3b8;
      border-top: 1px solid #e2e8f0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">DriveFlow</div>
      <div class="brand-sub">Car Rental Marketplace</div>
    </div>
    <div class="body">
      <h1 class="title">Verify your email address</h1>
      <p class="text">
        Thank you for signing up for DriveFlow. Enter the 6-digit verification code below to complete your registration and activate your account:
      </p>
      <div class="otp-box">
        <p class="otp-code">${otp}</p>
        <p class="expiry">This code expires in <strong>5 minutes</strong>.</p>
      </div>
      <div class="warning">
        <strong>Security Warning:</strong> Never share this code with anyone. DriveFlow staff will never contact you asking for your verification code.
      </div>
      <p class="text" style="margin-top: 24px; margin-bottom: 0;">
        If you did not attempt to sign up for DriveFlow, you can safely ignore this email.
      </p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} DriveFlow Car Rental Platform. All rights reserved.</p>
      <p>Sent automatically by the DriveFlow Verification System</p>
    </div>
  </div>
</body>
</html>
  `;

  const text = `DriveFlow — Car Rental Marketplace

Your email verification code is: ${otp}

This code expires in 5 minutes.

Security Warning: Never share this code with anyone. DriveFlow support will never ask for your verification code.

If you did not request this, you can safely ignore this email.

— DriveFlow Team`;

  try {
    const response = await resend.emails.send({
      from: "DriveFlow <onboarding@resend.dev>",
      to: email,
      subject: `${otp} is your DriveFlow verification code`,
      html,
      text,
    });

    if (response.error) {
      console.error("Resend email delivery error:", response.error);
      throw new Error(response.error.message || "Failed to send verification email");
    }

    return response.data;
  } catch (error) {
    console.error("Error sending OTP verification email:", error);
    throw error;
  }
}
