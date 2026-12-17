import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { validateEnquiryPayload } from "@/lib/validation";

/**
 * Server-side validated B2B enquiry handler.
 * Never returns a fabricated delivery success when no email/webhook provider
 * credentials are configured in the runtime environment.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        message: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const validation = validateEnquiryPayload(body);

  if (validation.isSpam) {
    return NextResponse.json(
      {
        delivered: false,
        code: "SPAM_REJECTED",
        message: "Automated submission rejected.",
      },
      { status: 400 }
    );
  }

  if (!validation.valid) {
    return NextResponse.json(
      {
        delivered: false,
        code: "VALIDATION_ERROR",
        message: "Please review and correct the highlighted fields.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL ?? siteConfig.email;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL;

  if (resendApiKey && fromEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: validation.data.email,
          subject: `New Industrial Enquiry: ${validation.data.productOrCategory} — ${validation.data.companyName}`,
          text: [
            `Name: ${validation.data.name}`,
            `Company: ${validation.data.companyName}`,
            `Phone: ${validation.data.phone}`,
            `Email: ${validation.data.email}`,
            `Product / Category: ${validation.data.productOrCategory}`,
            "",
            "Requirement Details:",
            validation.data.requirementDetails,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            delivered: false,
            code: "PROVIDER_ERROR",
            message:
              "Email provider could not deliver the enquiry at this time. Please use WhatsApp or phone.",
          },
          { status: 502 }
        );
      }

      const refId = `ME-${Date.now().toString(36).toUpperCase()}`;
      return NextResponse.json({
        delivered: true,
        referenceId: refId,
      });
    } catch {
      return NextResponse.json(
        {
          delivered: false,
          code: "PROVIDER_ERROR",
          message:
            "Unable to reach email service. Please send your enquiry via WhatsApp or phone.",
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "mayank-enterprise-website",
          submittedAt: new Date().toISOString(),
          enquiry: validation.data,
        }),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          {
            delivered: false,
            code: "PROVIDER_ERROR",
            message:
              "Enquiry webhook failed to accept submission. Please reach us on WhatsApp.",
          },
          { status: 502 }
        );
      }

      const refId = `ME-${Date.now().toString(36).toUpperCase()}`;
      return NextResponse.json({
        delivered: true,
        referenceId: refId,
      });
    } catch {
      return NextResponse.json(
        {
          delivered: false,
          code: "PROVIDER_ERROR",
          message:
            "Network failure reaching enquiry service. Please use WhatsApp or phone.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      delivered: false,
      code: "EMAIL_PROVIDER_NOT_CONFIGURED",
      message:
        "Server-side validation passed. Automated email delivery is not configured yet (missing RESEND_API_KEY/ENQUIRY_FROM_EMAIL or ENQUIRY_WEBHOOK_URL), so please complete your enquiry via WhatsApp or your email client.",
    },
    { status: 503 }
  );
}
