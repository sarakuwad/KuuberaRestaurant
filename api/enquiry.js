/**
 * ============================================================================
 * KUUBERA PURE VEG — SECURE SERVER-SIDE WHATSAPP ENQUIRY ROUTER
 * ============================================================================
 * Vercel Serverless Function: POST /api/enquiry
 *
 * Security & Confidentiality Guarantees:
 * 1. All API credentials and the private alternate recipient number are read
 *    EXCLUSIVELY from server-side environment variables (process.env).
 * 2. The private alternate recipient number is NEVER hardcoded in source code,
 *    NEVER logged in plaintext, and NEVER returned in any HTTP response.
 * 3. Only the official public primary restaurant WhatsApp number (919028167333)
 *    is ever returned for optional direct customer follow-up.
 * 4. Returns HTTP 200 (ok: true) ONLY after an external configured submission
 *    service (WhatsApp Cloud API or private webhook) actually accepts the
 *    enquiry. Never fabricates a success confirmation.
 * ============================================================================
 */

const PUBLIC_PRIMARY_WHATSAPP = "919028167333";
const DEDUP_TTL_MS = 3 * 60 * 1000; // 3-minute duplicate-submission window

// In-memory idempotency cache (scoped per warm serverless instance)
const recentSubmissions = new Map();

function cleanPhoneDigits(value) {
  return String(value || "").replace(/[^\d]/g, "");
}

function sanitizeText(value, maxLen = 500) {
  return String(value || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

function pruneExpiredCache() {
  const now = Date.now();
  for (const [key, expiresAt] of recentSubmissions.entries()) {
    if (expiresAt <= now) {
      recentSubmissions.delete(key);
    }
  }
}

function generateReferenceId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `KUB-${y}${m}${d}-${rand}`;
}

function formatIstTimestamp() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date());
  } catch (e) {
    return new Date().toISOString();
  }
}

function buildFormattedMessage(enquiry, referenceId) {
  const lines = [
    `*KUUBERA PURE VEG — ${enquiry.enquiryType.toUpperCase()}*`,
    `Ref: ${referenceId}`,
    "----------------------------------------",
    `*Customer Name:* ${enquiry.name}`,
    `*Phone Number:* ${enquiry.phone}`,
    `*Enquiry Type:* ${enquiry.enquiryType}`
  ];

  if (enquiry.eventType) lines.push(`*Event / Occasion:* ${enquiry.eventType}`);
  if (enquiry.subject) lines.push(`*Subject:* ${enquiry.subject}`);
  if (enquiry.date) lines.push(`*Preferred Date:* ${enquiry.date}`);
  if (enquiry.time) lines.push(`*Preferred Time:* ${enquiry.time}`);
  if (enquiry.guests) lines.push(`*Number of Guests:* ${enquiry.guests}`);
  if (enquiry.dietary) lines.push(`*Dietary / Catering:* ${enquiry.dietary}`);
  if (enquiry.message) lines.push(`*Message / Requests:* ${enquiry.message}`);

  lines.push("----------------------------------------");
  lines.push(`Received: ${formatIstTimestamp()} IST`);
  lines.push("Source: Kuubera Pure Veg Official Website");

  return lines.join("\n");
}

function buildPublicPrimaryWhatsAppUrl(formattedMessage) {
  const primaryPublic = cleanPhoneDigits(process.env.WHATSAPP_PRIMARY_RECIPIENT) || PUBLIC_PRIMARY_WHATSAPP;
  return `https://wa.me/${primaryPublic}?text=${encodeURIComponent(formattedMessage)}`;
}

async function sendViaWhatsAppCloudApi({ recipient, formattedMessage, enquiry, referenceId }) {
  const accessToken = (process.env.WHATSAPP_CLOUD_ACCESS_TOKEN || "").trim();
  const phoneNumberId = (process.env.WHATSAPP_CLOUD_PHONE_NUMBER_ID || "").trim();
  const apiVersion = (process.env.WHATSAPP_CLOUD_API_VERSION || "v21.0").trim();
  const templateName = (process.env.WHATSAPP_TEMPLATE_NAME || "").trim();
  const templateLang = (process.env.WHATSAPP_TEMPLATE_LANG || "en").trim();

  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  let payload;
  if (templateName) {
    // Business-initiated utility template (recommended by Meta for 24h+ delivery reliability)
    payload = {
      messaging_product: "whatsapp",
      to: recipient,
      type: "template",
      template: {
        name: templateName,
        language: { code: templateLang },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: `${enquiry.enquiryType} (${referenceId})` },
              { type: "text", text: enquiry.name },
              { type: "text", text: enquiry.phone },
              { type: "text", text: [enquiry.date, enquiry.time].filter(Boolean).join(" ") || "Not specified" },
              { type: "text", text: enquiry.guests || "Not specified" },
              { type: "text", text: enquiry.message || enquiry.eventType || enquiry.subject || "No additional notes" }
            ]
          }
        ]
      }
    };
  } else {
    payload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipient,
      type: "text",
      text: {
        preview_url: false,
        body: formattedMessage
      }
    };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`WhatsApp Cloud API returned HTTP ${response.status}`);
  }

  return await response.json();
}

async function sendViaPrivateWebhook({ formattedMessage, enquiry, referenceId, hasAlternateRecipient }) {
  const webhookUrl = (process.env.PRIVATE_ENQUIRY_WEBHOOK_URL || "").trim();
  const webhookSecret = (process.env.PRIVATE_ENQUIRY_WEBHOOK_SECRET || "").trim();

  const headers = {
    "Content-Type": "application/json"
  };
  if (webhookSecret) {
    headers["Authorization"] = `Bearer ${webhookSecret}`;
    headers["X-Kuubera-Webhook-Secret"] = webhookSecret;
  }

  // Note: Only pass recipient identifiers over the private server-to-server webhook
  const primaryRecipient = cleanPhoneDigits(process.env.WHATSAPP_PRIMARY_RECIPIENT) || PUBLIC_PRIMARY_WHATSAPP;
  const alternateRecipient = cleanPhoneDigits(process.env.WHATSAPP_ALTERNATE_RECIPIENT);

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({
      referenceId,
      receivedAt: new Date().toISOString(),
      enquiry,
      formattedMessage,
      routing: {
        primary: primaryRecipient,
        ...(hasAlternateRecipient && alternateRecipient ? { alternate: alternateRecipient } : {})
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Private notification webhook returned HTTP ${response.status}`);
  }

  return true;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({
      ok: false,
      status: "method_not_allowed",
      message: "Only POST requests are accepted for enquiry submission."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};

    const enquiry = {
      enquiryType: sanitizeText(body.enquiryType || "General Enquiry", 80),
      name: sanitizeText(body.name, 120),
      phone: sanitizeText(body.phone, 30),
      date: sanitizeText(body.date, 40),
      time: sanitizeText(body.time, 60),
      guests: sanitizeText(body.guests, 60),
      dietary: sanitizeText(body.dietary, 100),
      eventType: sanitizeText(body.eventType, 100),
      subject: sanitizeText(body.subject, 120),
      message: sanitizeText(body.message || body.notes, 1000)
    };

    // Basic input validation
    if (!enquiry.name || enquiry.name.length < 2) {
      return res.status(400).json({
        ok: false,
        status: "validation_error",
        message: "Please enter your full name."
      });
    }

    const customerPhoneDigits = cleanPhoneDigits(enquiry.phone);
    if (customerPhoneDigits.length < 7 || customerPhoneDigits.length > 15) {
      return res.status(400).json({
        ok: false,
        status: "validation_error",
        message: "Please enter a valid mobile or phone number."
      });
    }

    // Duplicate-submission protection (idempotency key + payload fingerprint)
    pruneExpiredCache();
    const submissionId = sanitizeText(body.submissionId, 80);
    const fingerprint = [
      enquiry.enquiryType.toLowerCase(),
      enquiry.name.toLowerCase(),
      customerPhoneDigits,
      enquiry.date,
      enquiry.time,
      enquiry.message.slice(0, 120).toLowerCase()
    ].join("|");

    if ((submissionId && recentSubmissions.has(`id:${submissionId}`)) || recentSubmissions.has(`fp:${fingerprint}`)) {
      return res.status(409).json({
        ok: false,
        status: "duplicate_submission",
        message: "This enquiry was already submitted moments ago. Our team has received your details."
      });
    }

    const referenceId = generateReferenceId();
    const formattedMessage = buildFormattedMessage(enquiry, referenceId);
    const primaryWhatsAppUrl = buildPublicPrimaryWhatsAppUrl(formattedMessage);

    // Check server-side WhatsApp Cloud API & private webhook configuration
    const hasCloudApi = Boolean(
      (process.env.WHATSAPP_CLOUD_ACCESS_TOKEN || "").trim() &&
      (process.env.WHATSAPP_CLOUD_PHONE_NUMBER_ID || "").trim()
    );
    const hasPrivateWebhook = Boolean((process.env.PRIVATE_ENQUIRY_WEBHOOK_URL || "").trim());

    if (!hasCloudApi && !hasPrivateWebhook) {
      // Do NOT return success when backend submission credentials are not yet configured
      return res.status(503).json({
        ok: false,
        status: "not_configured",
        referenceId,
        message:
          "Automated enquiry routing is pending WhatsApp Business API setup on the server. Please send your enquiry directly on WhatsApp (+91 90281 67333) or call us.",
        primaryWhatsAppUrl
      });
    }

    const primaryRecipient = cleanPhoneDigits(process.env.WHATSAPP_PRIMARY_RECIPIENT) || PUBLIC_PRIMARY_WHATSAPP;
    const alternateRecipient = cleanPhoneDigits(process.env.WHATSAPP_ALTERNATE_RECIPIENT);
    const hasDistinctAlternate = Boolean(alternateRecipient && alternateRecipient !== primaryRecipient);

    const deliveryTasks = [];

    if (hasCloudApi) {
      const recipients = hasDistinctAlternate
        ? [primaryRecipient, alternateRecipient]
        : [primaryRecipient];

      for (const recipient of recipients) {
        deliveryTasks.push(
          sendViaWhatsAppCloudApi({
            recipient,
            formattedMessage,
            enquiry,
            referenceId
          })
        );
      }
    }

    if (hasPrivateWebhook) {
      deliveryTasks.push(
        sendViaPrivateWebhook({
          formattedMessage,
          enquiry,
          referenceId,
          hasAlternateRecipient: hasDistinctAlternate
        })
      );
    }

    const results = await Promise.allSettled(deliveryTasks);
    const anyAccepted = results.some((r) => r.status === "fulfilled");

    if (!anyAccepted) {
      return res.status(502).json({
        ok: false,
        status: "delivery_failed",
        referenceId,
        message:
          "We could not complete automated submission right now. Please send your enquiry directly to Kuubera Pure Veg on WhatsApp (+91 90281 67333) or call us.",
        primaryWhatsAppUrl
      });
    }

    // Record idempotency keys ONLY after delivery is actually accepted
    const expiresAt = Date.now() + DEDUP_TTL_MS;
    if (submissionId) recentSubmissions.set(`id:${submissionId}`, expiresAt);
    recentSubmissions.set(`fp:${fingerprint}`, expiresAt);

    // Strictly sanitized response — NEVER discloses internal recipients or alternate number
    return res.status(200).json({
      ok: true,
      status: "accepted",
      referenceId,
      message:
        "Thank you! Your enquiry has been received by Kuubera Pure Veg. Our hospitality desk will contact you shortly to confirm.",
      primaryWhatsAppUrl
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      status: "server_error",
      message:
        "An unexpected error occurred while sending your enquiry. Please contact Kuubera Pure Veg directly on WhatsApp (+91 90281 67333) or by phone."
    });
  }
}
