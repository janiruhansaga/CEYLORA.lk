import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import crypto from "crypto";

interface ContactPayload {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  partnershipType?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = (body.name ?? "").trim();
    const businessName = (body.businessName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const partnershipType = (body.partnershipType ?? "").trim();
    const message = (body.message ?? "").trim();

    const errors: Record<string, string> = {};

    if (name.length < 2 || name.length > 120) {
      errors.name = "Please enter your full name (2–120 characters).";
    }
    if (businessName.length < 2 || businessName.length > 160) {
      errors.businessName = "Please enter your business or organization name.";
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      errors.email = "Please provide a valid email address.";
    }
    if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
      errors.phone = "Please provide a valid phone number.";
    }
    if (partnershipType.length < 2 || partnershipType.length > 80) {
      errors.partnershipType = "Please choose a valid partnership category.";
    }
    if (message.length < 15 || message.length > 4000) {
      errors.message =
        "Please include at least 15 characters describing your enquiry.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          error: "Please correct the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `CEY-${Date.now().toString(36).toUpperCase()}-${crypto
      .randomBytes(2)
      .toString("hex")
      .toUpperCase()}`;

    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name,
      businessName,
      email,
      phone: phone || null,
      partnershipType,
      message,
    };

    // 1. Forward to configured webhook (CRM / email relay) if present
    const webhookUrl = process.env.PARTNERSHIP_WEBHOOK_URL?.trim();
    let forwardedToWebhook = false;

    if (webhookUrl) {
      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (process.env.PARTNERSHIP_WEBHOOK_SECRET) {
          headers["X-Ceylora-Webhook-Secret"] =
            process.env.PARTNERSHIP_WEBHOOK_SECRET;
        }

        const webhookRes = await fetch(webhookUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(record),
        });

        if (!webhookRes.ok) {
          console.error(
            `[CEYLORA Contact] Webhook returned HTTP ${webhookRes.status} for ${referenceId}`
          );
          return NextResponse.json(
            {
              error:
                "Our enquiry relay is temporarily unavailable. Please try again shortly or email partnerships@ceylora.lk directly.",
            },
            { status: 502 }
          );
        }
        forwardedToWebhook = true;
      } catch (err) {
        console.error("[CEYLORA Contact] Webhook forwarding failed:", err);
        return NextResponse.json(
          {
            error:
              "Unable to deliver your enquiry at this moment. Please try again or email partnerships@ceylora.lk directly.",
          },
          { status: 502 }
        );
      }
    }

    // 2. Append to local server inquiry log when filesystem is writable
    try {
      const dataDir = path.join(process.cwd(), "data");
      fs.mkdirSync(dataDir, { recursive: true });
      fs.appendFileSync(
        path.join(dataDir, "inquiries.ndjson"),
        JSON.stringify(record) + "\n",
        "utf-8"
      );
    } catch {
      // Read-only serverless environments are expected when using external webhook
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        forwarded: forwardedToWebhook,
        message: forwardedToWebhook
          ? "Thank you. Your partnership enquiry has been delivered to the CEYLORA partnerships desk."
          : "Thank you. Your partnership enquiry has been recorded by CEYLORA. Our team will follow up via email.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try submitting the form again." },
      { status: 400 }
    );
  }
}
