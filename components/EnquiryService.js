/**
 * ============================================================================
 * KUUBERA PURE VEG — UNIFIED FRONTEND ENQUIRY SERVICE & WHATSAPP MODAL
 * ============================================================================
 * Routes all website enquiries (Contact, Book a Table, Kuubera Lawns Events,
 * Group Dining, and WhatsApp Enquiry Buttons) through POST /api/enquiry.
 *
 * Security Notes:
 * - Only the sole public primary restaurant number (+91 90281 67333) exists
 *   anywhere in frontend code.
 * - Success messages are shown ONLY when the backend submission service
 *   returns HTTP 200 with { ok: true, status: "accepted" }.
 * - Includes client-side duplicate submission prevention & in-flight locks.
 * ============================================================================
 */

(function () {
  const h = React.createElement;
  const PUBLIC_WHATSAPP_DIGITS = "919028167333";

  // Client-side duplicate-submission protection (prevents double-click / rapid resubmits)
  const inFlightKeys = new Set();
  const recentFingerprints = new Map();
  const CLIENT_DEDUP_MS = 20000;

  function buildPrimaryWhatsAppMessage(payload) {
    const lines = [
      `*KUUBERA PURE VEG — ${(payload.enquiryType || "ENQUIRY").toUpperCase()}*`,
      "----------------------------------------",
      `*Customer Name:* ${payload.name || ""}`,
      `*Phone Number:* ${payload.phone || ""}`,
      `*Enquiry Type:* ${payload.enquiryType || "General Enquiry"}`
    ];
    if (payload.eventType) lines.push(`*Event / Occasion:* ${payload.eventType}`);
    if (payload.subject) lines.push(`*Subject:* ${payload.subject}`);
    if (payload.date) lines.push(`*Preferred Date:* ${payload.date}`);
    if (payload.time) lines.push(`*Preferred Time:* ${payload.time}`);
    if (payload.guests) lines.push(`*Number of Guests:* ${payload.guests}`);
    if (payload.dietary) lines.push(`*Dietary / Catering:* ${payload.dietary}`);
    if (payload.message || payload.notes) {
      lines.push(`*Message / Requests:* ${payload.message || payload.notes}`);
    }
    lines.push("----------------------------------------");
    return lines.join("\n");
  }

  function buildPrimaryWhatsAppUrl(payload, config) {
    const publicDigits = (config && config.contact && config.contact.whatsappNumber) || PUBLIC_WHATSAPP_DIGITS;
    return `https://wa.me/${publicDigits}?text=${encodeURIComponent(buildPrimaryWhatsAppMessage(payload))}`;
  }

  function makeSubmissionId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }

  async function submitEnquiry(payload, config) {
    const name = String(payload.name || "").trim();
    const phone = String(payload.phone || "").trim();
    const fallbackUrl = buildPrimaryWhatsAppUrl(payload, config);

    if (name.length < 2) {
      return {
        ok: false,
        status: "validation_error",
        message: "Please enter your full name.",
        primaryWhatsAppUrl: fallbackUrl
      };
    }

    const digits = phone.replace(/[^\d]/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return {
        ok: false,
        status: "validation_error",
        message: "Please enter a valid phone or mobile number.",
        primaryWhatsAppUrl: fallbackUrl
      };
    }

    const fp = [
      (payload.enquiryType || "").toLowerCase(),
      name.toLowerCase(),
      digits,
      payload.date || "",
      payload.time || "",
      (payload.message || payload.notes || "").slice(0, 120).toLowerCase()
    ].join("|");

    const now = Date.now();
    if (inFlightKeys.has(fp)) {
      return {
        ok: false,
        status: "duplicate_submission",
        message: "Your enquiry is currently being submitted. Please wait a moment.",
        primaryWhatsAppUrl: fallbackUrl
      };
    }

    const lastSent = recentFingerprints.get(fp);
    if (lastSent && now - lastSent < CLIENT_DEDUP_MS) {
      return {
        ok: false,
        status: "duplicate_submission",
        message: "This enquiry was already submitted moments ago. Please wait before sending again.",
        primaryWhatsAppUrl: fallbackUrl
      };
    }

    inFlightKeys.add(fp);
    const submissionId = makeSubmissionId();

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          ...payload,
          name,
          phone,
          submissionId
        })
      });

      let data = null;
      try {
        data = await response.json();
      } catch (parseErr) {
        data = null;
      }

      if (response.ok && data && data.ok === true && data.status === "accepted") {
        recentFingerprints.set(fp, Date.now());
        return {
          ok: true,
          status: "accepted",
          referenceId: data.referenceId || "",
          message:
            data.message ||
            "Thank you! Your enquiry has been accepted by Kuubera Pure Veg. Our team will reach out shortly.",
          primaryWhatsAppUrl: data.primaryWhatsAppUrl || fallbackUrl
        };
      }

      return {
        ok: false,
        status: (data && data.status) || (response.status === 503 ? "not_configured" : "delivery_failed"),
        referenceId: (data && data.referenceId) || "",
        message:
          (data && data.message) ||
          "Automated enquiry routing could not accept the submission right now. Please send your enquiry directly on WhatsApp (+91 90281 67333) or call us.",
        primaryWhatsAppUrl: (data && data.primaryWhatsAppUrl) || fallbackUrl
      };
    } catch (networkErr) {
      return {
        ok: false,
        status: "network_error",
        message:
          "Unable to reach the automated enquiry service. Please send your enquiry directly on WhatsApp (+91 90281 67333) or call us.",
        primaryWhatsAppUrl: fallbackUrl
      };
    } finally {
      inFlightKeys.delete(fp);
    }
  }

  // Honest Status Feedback Banner (Shows success ONLY when backend accepted the submission)
  function EnquiryStatusBanner({ result, config }) {
    if (!result) return null;

    const phoneDisplay = (config && config.contact && config.contact.phoneDisplay) || "+91 90281 67333";
    const phoneClean = (config && config.contact && config.contact.phoneClean) || "+919028167333";

    if (result.ok && result.status === "accepted") {
      return h(
        "div",
        {
          role: "status",
          className:
            "p-4 rounded-sm bg-emerald-950/85 border border-emerald-400/70 text-xs text-[#FFF9EF] space-y-2.5 animate-fadeIn"
        },
        h(
          "div",
          { className: "flex items-center justify-between gap-2 flex-wrap" },
          h(
            "p",
            { className: "font-bold uppercase tracking-wider text-emerald-300" },
            "✓ Enquiry Accepted by Kuubera Pure Veg"
          ),
          result.referenceId &&
            h(
              "span",
              { className: "font-mono text-[11px] px-2 py-0.5 rounded-sm bg-emerald-900/80 text-emerald-200 border border-emerald-400/40" },
              `Ref: ${result.referenceId}`
            )
        ),
        h("p", { className: "text-[#E8D7A5] leading-relaxed" }, result.message),
        h(
          "p",
          { className: "text-[11px] text-[#E8D7A5]/80" },
          "Note: This is a submitted enquiry—our desk will confirm availability with you directly."
        ),
        result.primaryWhatsAppUrl &&
          h(
            "div",
            { className: "pt-1" },
            h(
              "a",
              {
                href: result.primaryWhatsAppUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider bg-emerald-600 text-white rounded-sm hover:bg-emerald-500 transition-colors"
              },
              `Also Open Chat on WhatsApp (${phoneDisplay}) ↗`
            )
          )
      );
    }

    if (result.status === "validation_error" || result.status === "duplicate_submission") {
      return h(
        "div",
        {
          role: "alert",
          className:
            "p-4 rounded-sm bg-amber-950/85 border border-[#D4AF37] text-xs text-[#FFF9EF] space-y-1 animate-fadeIn"
        },
        h(
          "p",
          { className: "font-bold uppercase tracking-wider text-[#D4AF37]" },
          result.status === "duplicate_submission" ? "Duplicate Submission Prevented" : "Please Check Your Details"
        ),
        h("p", { className: "text-[#E8D7A5] leading-relaxed" }, result.message)
      );
    }

    // Honest Fallback when Backend Cloud API is not yet configured or temporarily unreachable
    return h(
      "div",
      {
        role: "alert",
        className:
          "p-4 rounded-sm bg-[#10265C] border border-[#D4AF37] text-xs text-[#FFF9EF] space-y-3 animate-fadeIn"
      },
      h(
        "p",
        { className: "font-bold uppercase tracking-wider text-[#D4AF37]" },
        "Direct WhatsApp Submission Required"
      ),
      h("p", { className: "text-[#E8D7A5] leading-relaxed" }, result.message),
      h(
        "div",
        { className: "flex flex-wrap items-center gap-2.5 pt-1" },
        result.primaryWhatsAppUrl &&
          h(
            "a",
            {
              href: result.primaryWhatsAppUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className:
                "inline-flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wider bg-emerald-600 text-white border border-emerald-400/50 rounded-sm hover:bg-emerald-500 transition-colors"
            },
            `Send on WhatsApp (${phoneDisplay}) →`
          ),
        h(
          "a",
          {
            href: `tel:${phoneClean}`,
            className:
              "inline-flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wider bg-[#091735] text-[#D4AF37] border border-[#D4AF37]/60 rounded-sm hover:bg-[#D4AF37] hover:text-[#091735] transition-colors"
          },
          `Call ${phoneDisplay}`
        )
      )
    );
  }

  // Unified Quick WhatsApp Enquiry Modal (Used by all WhatsApp Enquiry Buttons across the site)
  function WhatsAppEnquiryModal({ isOpen, onClose, config }) {
    const [form, setForm] = React.useState({
      name: "",
      phone: "",
      enquiryType: "WhatsApp Quick Enquiry",
      date: "",
      guests: "",
      message: ""
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [result, setResult] = React.useState(null);

    React.useEffect(() => {
      if (!isOpen) {
        setResult(null);
      }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (isSubmitting) return;
      setIsSubmitting(true);
      setResult(null);
      const res = await submitEnquiry(form, config);
      setResult(res);
      setIsSubmitting(false);
      if (res.ok) {
        setForm({
          name: "",
          phone: "",
          enquiryType: "WhatsApp Quick Enquiry",
          date: "",
          guests: "",
          message: ""
        });
      }
    };

    const phoneDisplay = (config && config.contact && config.contact.phoneDisplay) || "+91 90281 67333";
    const publicWhatsAppDigits = (config && config.contact && config.contact.whatsappNumber) || PUBLIC_WHATSAPP_DIGITS;

    return h(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "WhatsApp Enquiry — Kuubera Pure Veg",
        onClick: onClose,
        className:
          "fixed inset-0 z-50 bg-[#091735]/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      },
      h(
        "div",
        {
          onClick: (e) => e.stopPropagation(),
          className:
            "w-full max-w-lg bg-[#091735] text-[#FFF9EF] border-2 border-[#D4AF37] rounded-sm shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        },
        // Header
        h(
          "div",
          {
            className:
              "px-6 py-4 bg-[#10265C] border-b border-[#D4AF37]/40 flex items-center justify-between"
          },
          h(
            "div",
            null,
            h("h3", { className: "font-serif text-2xl font-bold text-[#D4AF37]" }, "WhatsApp Enquiry"),
            h("p", { className: "text-xs text-[#E8D7A5]" }, `Kuubera Pure Veg • Official WhatsApp: ${phoneDisplay}`)
          ),
          h(
            "button",
            {
              type: "button",
              onClick: onClose,
              "aria-label": "Close WhatsApp Enquiry Modal",
              className:
                "w-8 h-8 rounded-sm bg-[#091735] border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#8B1726] hover:text-[#FFF9EF]"
            },
            "✕"
          )
        ),

        // Body
        h(
          "form",
          { onSubmit: handleSubmit, className: "p-6 space-y-4" },
          h(EnquiryStatusBanner, { result, config }),

          h(
            "div",
            { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Your Name *"),
              h("input", {
                type: "text",
                required: true,
                disabled: isSubmitting,
                value: form.name,
                onChange: (e) => setForm({ ...form, name: e.target.value }),
                placeholder: "Your full name",
                className:
                  "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm focus:outline-none focus:border-[#D4AF37]"
              })
            ),
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Mobile Number *"),
              h("input", {
                type: "tel",
                required: true,
                disabled: isSubmitting,
                value: form.phone,
                onChange: (e) => setForm({ ...form, phone: e.target.value }),
                placeholder: "+91 98XXX XXXXX",
                className:
                  "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm focus:outline-none focus:border-[#D4AF37]"
              })
            )
          ),

          h(
            "div",
            { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Enquiry Type"),
              h(
                "select",
                {
                  disabled: isSubmitting,
                  value: form.enquiryType,
                  onChange: (e) => setForm({ ...form, enquiryType: e.target.value }),
                  className:
                    "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
                },
                [
                  "WhatsApp Quick Enquiry",
                  "Table Reservation Enquiry",
                  "Kuubera Lawns Event Enquiry",
                  "Group Dining / Highway Halt",
                  "Jain Food / Menu Enquiry"
                ].map((opt) => h("option", { key: opt, value: opt }, opt))
              )
            ),
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Preferred Date (Optional)"),
              h("input", {
                type: "date",
                disabled: isSubmitting,
                value: form.date,
                onChange: (e) => setForm({ ...form, date: e.target.value }),
                className:
                  "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
              })
            )
          ),

          h(
            "div",
            null,
            h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Guests (Optional)"),
            h("input", {
              type: "text",
              disabled: isSubmitting,
              value: form.guests,
              onChange: (e) => setForm({ ...form, guests: e.target.value }),
              placeholder: "e.g. 4 Guests / 50 Guests",
              className:
                "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
            })
          ),

          h(
            "div",
            null,
            h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Message *"),
            h("textarea", {
              rows: 3,
              required: true,
              disabled: isSubmitting,
              value: form.message,
              onChange: (e) => setForm({ ...form, message: e.target.value }),
              placeholder: "How can Kuubera Pure Veg assist you?",
              className:
                "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
            })
          ),

          h(
            "div",
            { className: "pt-2 flex flex-col sm:flex-row gap-3" },
            h(
              "button",
              {
                type: "submit",
                disabled: isSubmitting,
                className:
                  "flex-1 py-3 px-4 text-xs font-bold uppercase tracking-[0.2em] bg-emerald-700 text-[#FFF9EF] border border-[#D4AF37] rounded-sm hover:bg-emerald-600 disabled:opacity-60 transition-all"
              },
              isSubmitting ? "SENDING ENQUIRY..." : "SUBMIT WHATSAPP ENQUIRY →"
            ),
            h(
              "a",
              {
                href: `https://wa.me/${publicWhatsAppDigits}?text=${encodeURIComponent(
                  "Hello Kuubera Pure Veg, I would like to make an enquiry."
                )}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "py-3 px-4 text-xs font-bold uppercase tracking-[0.16em] bg-[#10265C] text-[#D4AF37] border border-[#D4AF37] rounded-sm text-center hover:bg-[#D4AF37] hover:text-[#091735] transition-all"
              },
              "DIRECT CHAT ↗"
            )
          )
        )
      )
    );
  }

  window.KuuberaEnquiry = {
    submitEnquiry,
    buildPrimaryWhatsAppUrl,
    EnquiryStatusBanner,
    WhatsAppEnquiryModal
  };
})();
