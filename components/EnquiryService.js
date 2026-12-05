/**
 * ============================================================================
 * KUUBERA PURE VEG — CLEAN WHATSAPP ENQUIRY SERVICE & QUICK ENQUIRY MODAL
 * ============================================================================
 * Simple, reliable WhatsApp enquiry workflow for all website forms:
 * 1. Validates required fields (Customer Name & Mobile Number).
 * 2. Generates a cleanly formatted WhatsApp message with all submitted details.
 * 3. Immediately opens WhatsApp to the sole public primary number (+91 90281 67333)
 *    with the message pre-filled so the customer simply presses Send.
 * 4. Displays an elegant royal-blue & gold instruction message clearly noting
 *    that the customer must press Send in WhatsApp to complete the enquiry.
 *
 * Strictly zero technical/API notices shown to customers, and zero confidential
 * numbers anywhere in frontend code.
 * ============================================================================
 */

(function () {
  const h = React.createElement;
  const PUBLIC_WHATSAPP_DIGITS = "919028167333";

  function buildPrimaryWhatsAppMessage(payload) {
    const lines = [
      `*KUUBERA PURE VEG — ${(payload.enquiryType || "ENQUIRY").toUpperCase()}*`,
      "----------------------------------------",
      `*Customer Name:* ${payload.name || ""}`,
      `*Mobile Number:* ${payload.phone || ""}`,
      `*Enquiry Type:* ${payload.enquiryType || "General Enquiry"}`
    ];
    if (payload.eventType) lines.push(`*Event / Occasion:* ${payload.eventType}`);
    if (payload.subject) lines.push(`*Enquiry Category:* ${payload.subject}`);
    if (payload.date) lines.push(`*Preferred Date:* ${payload.date}`);
    if (payload.time) lines.push(`*Preferred Time:* ${payload.time}`);
    if (payload.guests) lines.push(`*Number of Guests:* ${payload.guests}`);
    if (payload.dietary) lines.push(`*Dietary / Catering:* ${payload.dietary}`);
    if (payload.message || payload.notes) {
      lines.push(`*Message:* ${payload.message || payload.notes}`);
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

    if (name.length < 2) {
      return {
        ok: false,
        status: "validation_error",
        message: "Please enter your full name to continue."
      };
    }

    const digits = phone.replace(/[^\d]/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return {
        ok: false,
        status: "validation_error",
        message: "Please enter a valid mobile number (7 to 15 digits)."
      };
    }

    const cleanPayload = {
      ...payload,
      name,
      phone
    };

    const primaryWhatsAppUrl = buildPrimaryWhatsAppUrl(cleanPayload, config);

    // Immediately open WhatsApp synchronously inside the click/submit gesture so browsers allow it
    try {
      window.open(primaryWhatsAppUrl, "_blank", "noopener,noreferrer");
    } catch (e) {}

    // Silent, non-blocking optional server relay (never exposes any technical notice to visitors)
    try {
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...cleanPayload,
          submissionId: makeSubmissionId()
        })
      }).catch(() => {});
    } catch (e) {}

    return {
      ok: true,
      status: "whatsapp_opened",
      primaryWhatsAppUrl,
      message:
        "WhatsApp has been opened with your pre-filled enquiry for Kuubera Pure Veg (+91 90281 67333). Please press Send in WhatsApp to complete your enquiry."
    };
  }

  // Elegant Customer-Facing Status & Instruction Banner (Zero Technical Notices)
  function EnquiryStatusBanner({ result, config }) {
    if (!result) return null;

    const phoneDisplay = (config && config.contact && config.contact.phoneDisplay) || "+91 90281 67333";
    const phoneClean = (config && config.contact && config.contact.phoneClean) || "+919028167333";

    if (result.status === "validation_error") {
      return h(
        "div",
        {
          role: "alert",
          className:
            "p-4 rounded-sm bg-[#8B1726]/25 border border-[#D4AF37] text-xs text-[#FFF9EF] space-y-1 animate-fadeIn"
        },
        h(
          "p",
          { className: "font-bold uppercase tracking-wider text-[#D4AF37]" },
          "Please Check Your Details"
        ),
        h("p", { className: "text-[#E8D7A5] leading-relaxed" }, result.message)
      );
    }

    if (result.status === "whatsapp_opened") {
      return h(
        "div",
        {
          role: "status",
          className:
            "p-5 rounded-sm bg-[#10265C] border border-[#D4AF37] text-xs text-[#FFF9EF] space-y-3 shadow-lg animate-fadeIn"
        },
        h(
          "div",
          { className: "flex items-center gap-2" },
          h("span", { className: "w-2 h-2 rounded-full bg-emerald-400 shrink-0" }),
          h(
            "p",
            { className: "font-serif text-sm sm:text-base font-bold uppercase tracking-wider text-[#D4AF37]" },
            "WhatsApp Opened — Press Send to Complete"
          )
        ),
        h("p", { className: "text-[#FFF9EF]/95 leading-relaxed" }, result.message),
        h(
          "p",
          { className: "text-[11px] text-[#E8D7A5]/85 leading-relaxed" },
          "Your enquiry will be received by our hospitality desk once you press Send in WhatsApp. If WhatsApp did not open automatically, tap the button below."
        ),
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
                  "inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] bg-emerald-700 text-[#FFF9EF] border border-[#D4AF37]/70 rounded-sm hover:bg-emerald-600 transition-colors"
              },
              `Open WhatsApp (${phoneDisplay}) →`
            ),
          h(
            "a",
            {
              href: `tel:${phoneClean}`,
              className:
                "inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] bg-[#091735] text-[#D4AF37] border border-[#D4AF37]/60 rounded-sm hover:bg-[#D4AF37] hover:text-[#091735] transition-colors"
            },
            `Call ${phoneDisplay}`
          )
        )
      );
    }

    return null;
  }

  // Unified Quick WhatsApp Enquiry Modal
  function WhatsAppEnquiryModal({ isOpen, onClose, config }) {
    const [form, setForm] = React.useState({
      name: "",
      phone: "",
      enquiryType: "General Enquiry",
      date: "",
      guests: "4 Guests",
      message: ""
    });
    const [result, setResult] = React.useState(null);

    React.useEffect(() => {
      if (!isOpen) {
        setResult(null);
      }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
      e.preventDefault();
      const res = await submitEnquiry(form, config);
      setResult(res);
    };

    const phoneDisplay = (config && config.contact && config.contact.phoneDisplay) || "+91 90281 67333";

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
            h("p", { className: "text-xs text-[#E8D7A5]" }, `Kuubera Pure Veg • WhatsApp: ${phoneDisplay}`)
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
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Customer Name *"),
              h("input", {
                type: "text",
                required: true,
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
            { className: "grid grid-cols-1 sm:grid-cols-3 gap-3" },
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Enquiry Type"),
              h(
                "select",
                {
                  value: form.enquiryType,
                  onChange: (e) => setForm({ ...form, enquiryType: e.target.value }),
                  className:
                    "w-full px-2.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
                },
                [
                  "General Enquiry",
                  "Table Reservation",
                  "Kuubera Lawns Event",
                  "Group Dining / Halt",
                  "Jain Food / Menu"
                ].map((opt) => h("option", { key: opt, value: opt }, opt))
              )
            ),
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Preferred Date"),
              h("input", {
                type: "date",
                value: form.date,
                onChange: (e) => setForm({ ...form, date: e.target.value }),
                className:
                  "w-full px-2.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
              })
            ),
            h(
              "div",
              null,
              h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Guests"),
              h(
                "select",
                {
                  value: form.guests,
                  onChange: (e) => setForm({ ...form, guests: e.target.value }),
                  className:
                    "w-full px-2.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
                },
                [
                  "2 Guests",
                  "3 – 4 Guests",
                  "5 – 6 Guests",
                  "7 – 10 Guests",
                  "10 – 20 Guests",
                  "20+ Guests / Event"
                ].map((g) => h("option", { key: g, value: g }, g))
              )
            )
          ),

          h(
            "div",
            null,
            h("label", { className: "block text-xs uppercase tracking-wider text-[#E8D7A5] mb-1" }, "Message *"),
            h("textarea", {
              rows: 3,
              required: true,
              value: form.message,
              onChange: (e) => setForm({ ...form, message: e.target.value }),
              placeholder: "How can Kuubera Pure Veg assist you?",
              className:
                "w-full px-3 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/50 rounded-sm"
            })
          ),

          h(
            "button",
            {
              type: "submit",
              className:
                "w-full py-3.5 px-4 text-xs font-bold uppercase tracking-[0.2em] bg-[#8B1726] text-[#FFF9EF] border border-[#D4AF37] rounded-sm hover:bg-[#a31c2d] shadow-lg transition-all"
            },
            "SUBMIT ENQUIRY ON WHATSAPP →"
          ),
          h(
            "p",
            { className: "text-[11px] text-[#E8D7A5]/75 text-center" },
            `Opens WhatsApp (${phoneDisplay}) with your enquiry pre-filled — simply press Send.`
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
