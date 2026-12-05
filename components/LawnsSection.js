/**
 * ============================================================================
 * KUUBERA LAWNS — LUXURY OUTDOOR VENUE SHOWCASE & DEDICATED EVENTS PAGE
 * ============================================================================
 * Showcases Kuubera's new outdoor lawn & open-air courtyard for weddings,
 * corporate events, birthdays, anniversaries, festivities & party orders.
 * Uses refined contemporary Indian luxury palette (#101C46, #09132D, #C6A15B,
 * #F8F5ED, #8D2028) and zero prices.
 * ============================================================================
 */

(function () {
  const h = React.createElement;
  const { GoldOrnamentDivider } = window.KuuberaBrand;

  function buildWhatsAppUrl(phoneDigits, message) {
    return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
  }

  // Bespoke Minimalist Antique-Gold SVG Icons for Events & Venue Highlights
  function LawnsIcon({ type, className = "w-5 h-5 text-[#C6A15B]" }) {
    const paths = {
      rings: [
        h("circle", { key: 1, cx: "9.5", cy: "13.5", r: "5", stroke: "currentColor", strokeWidth: "1.6" }),
        h("circle", { key: 2, cx: "15", cy: "11.5", r: "5", stroke: "currentColor", strokeWidth: "1.6" }),
        h("path", { key: 3, d: "M15 4.5L16.5 6.5H13.5L15 4.5Z", fill: "currentColor" })
      ],
      briefcase: [
        h("rect", { key: 1, x: "3", y: "7", width: "18", height: "13", rx: "2", stroke: "currentColor", strokeWidth: "1.6" }),
        h("path", { key: 2, d: "M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18", stroke: "currentColor", strokeWidth: "1.6" })
      ],
      cake: [
        h("path", { key: 1, d: "M4 20h16M6 20v-7a2 2 0 012-2h8a2 2 0 012 2v7", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
        h("path", { key: 2, d: "M12 11V7M9 11V8.5M15 11V8.5", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
        h("circle", { key: 3, cx: "12", cy: "5", r: "1", fill: "currentColor" })
      ],
      sparkle: [
        h("path", { key: 1, d: "M12 3l2.1 6.2L20 11.3l-5.9 2.1L12 19.6l-2.1-6.2L4 11.3l5.9-2.1L12 3z", stroke: "currentColor", strokeWidth: "1.6", strokeLinejoin: "round" })
      ],
      users: [
        h("circle", { key: 1, cx: "9", cy: "8", r: "3", stroke: "currentColor", strokeWidth: "1.6" }),
        h("circle", { key: 2, cx: "16.5", cy: "9.5", r: "2.3", stroke: "currentColor", strokeWidth: "1.5" }),
        h("path", { key: 3, d: "M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15 15c2.2.3 4.5 1.8 4.5 4.5", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
      ],
      dining: [
        h("path", { key: 1, d: "M4 17h16M6 17c0-4.2 2.7-7.5 6-7.5s6 3.3 6 7.5M12 9.5V7.5M3 20h18", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
      ],
      waterfall: [
        h("path", { key: 1, d: "M4 6h16M7 6v10M12 6v12M17 6v10M4 20c2-1 4-1 6 0s4 1 6 0 2-1 4 0", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
      ],
      leaf: [
        h("path", { key: 1, d: "M12 3C7.5 3 4.5 7.2 4.5 12c0 4 3 7 7.5 8.5 4.5-1.5 7.5-4.5 7.5-8.5 0-4.8-3-9-7.5-9z", stroke: "currentColor", strokeWidth: "1.6" }),
        h("path", { key: 2, d: "M12 7v11M12 12l3-2.2M12 14.5l-3-2.2", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ],
      layout: [
        h("rect", { key: 1, x: "3", y: "4", width: "8", height: "7", rx: "1", stroke: "currentColor", strokeWidth: "1.6" }),
        h("rect", { key: 2, x: "13", y: "4", width: "8", height: "7", rx: "1", stroke: "currentColor", strokeWidth: "1.6" }),
        h("rect", { key: 3, x: "3", y: "13", width: "18", height: "7", rx: "1", stroke: "currentColor", strokeWidth: "1.6" })
      ],
      pin: [
        h("path", { key: 1, d: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1113 0c0 5.4-6.5 11-6.5 11z", stroke: "currentColor", strokeWidth: "1.6" }),
        h("circle", { key: 2, cx: "12", cy: "10", r: "2.2", stroke: "currentColor", strokeWidth: "1.6" })
      ]
    };

    return h(
      "svg",
      { viewBox: "0 0 24 24", fill: "none", className, "aria-hidden": "true" },
      paths[type] || paths.sparkle
    );
  }

  // Reusable Event Booking Enquiry Form (Sends Directly via WhatsApp or Direct Call)
  function LawnsEnquiryForm({ config, lawnsData, preselectedEvent = "Weddings & Receptions" }) {
    const [form, setForm] = React.useState({
      name: "",
      phone: "",
      eventType: preselectedEvent,
      date: "",
      guestEstimate: "50 – 100 Guests",
      catering: "100% Pure Vegetarian Menu",
      notes: ""
    });

    React.useEffect(() => {
      if (preselectedEvent) {
        setForm((prev) => ({ ...prev, eventType: preselectedEvent }));
      }
    }, [preselectedEvent]);

    const handleSubmit = (e) => {
      e.preventDefault();
      const text = [
        "*KUUBERA LAWNS — EVENT & FUNCTION ENQUIRY*",
        "----------------------------------------",
        `*Name:* ${form.name}`,
        `*Phone:* ${form.phone}`,
        `*Event / Occasion:* ${form.eventType}`,
        `*Preferred Date:* ${form.date || "Flexible / To be discussed"}`,
        `*Estimated Guests:* ${form.guestEstimate}`,
        `*Catering Preference:* ${form.catering}`,
        form.notes ? `*Event Details / Requests:* ${form.notes}` : "",
        "----------------------------------------",
        "Sent via Kuubera Pure Veg & Lawns Website"
      ]
        .filter(Boolean)
        .join("\n");

      window.open(buildWhatsAppUrl(config.contact.whatsappNumber, text), "_blank", "noopener,noreferrer");
    };

    return h(
      "form",
      { onSubmit: handleSubmit, className: "space-y-4" },
      h(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
            "Your Name *"
          ),
          h("input", {
            type: "text",
            required: true,
            value: form.name,
            onChange: (e) => setForm({ ...form, name: e.target.value }),
            placeholder: "Full name",
            className:
              "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] placeholder-[#E2D5BE]/45 border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
          })
        ),
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
            "Phone Number *"
          ),
          h("input", {
            type: "tel",
            required: true,
            value: form.phone,
            onChange: (e) => setForm({ ...form, phone: e.target.value }),
            placeholder: "+91 98XXX XXXXX",
            className:
              "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] placeholder-[#E2D5BE]/45 border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
          })
        )
      ),

      h(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
            "Type of Event *"
          ),
          h(
            "select",
            {
              value: form.eventType,
              onChange: (e) => setForm({ ...form, eventType: e.target.value }),
              className:
                "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
            },
            [
              "Weddings & Receptions",
              "Engagement / Sangeet / Mehndi",
              "Corporate Events & Offsites",
              "Birthdays & Anniversaries",
              "Festivities & Cultural Functions",
              "Family Reunions & Social Events",
              "Party Orders & Custom Catering"
            ].map((ev) => h("option", { key: ev, value: ev }, ev))
          )
        ),
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
            "Preferred Date"
          ),
          h("input", {
            type: "date",
            value: form.date,
            onChange: (e) => setForm({ ...form, date: e.target.value }),
            className:
              "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
          })
        )
      ),

      h(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
            "Estimated Gathering"
          ),
          h(
            "select",
            {
              value: form.guestEstimate,
              onChange: (e) => setForm({ ...form, guestEstimate: e.target.value }),
              className:
                "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
            },
            [
              "Under 50 Guests (Intimate Gathering)",
              "50 – 100 Guests",
              "100 – 250 Guests",
              "250 – 500 Guests",
              "500+ Guests (Grand Celebration)"
            ].map((g) => h("option", { key: g, value: g }, g))
          )
        ),
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
            "Catering Preference"
          ),
          h(
            "select",
            {
              value: form.catering,
              onChange: (e) => setForm({ ...form, catering: e.target.value }),
              className:
                "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
            },
            [
              "100% Pure Vegetarian Menu",
              "Pure Veg + Dedicated Jain Counter",
              "Strict Jain Event Menu (No Onion / Garlic)",
              "Custom Multi-Cuisine & Live Counters"
            ].map((c) => h("option", { key: c, value: c }, c))
          )
        )
      ),

      h(
        "div",
        null,
        h(
          "label",
          { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2D5BE] mb-1.5" },
          "Event Vision / Special Requirements (Optional)"
        ),
        h("textarea", {
          rows: 3,
          value: form.notes,
          onChange: (e) => setForm({ ...form, notes: e.target.value }),
          placeholder: "Tell us about your occasion, preferred timing (day / evening), decor ideas, or menu requests...",
          className:
            "w-full px-3.5 py-2.5 text-sm bg-[#101C46] text-[#F8F5ED] placeholder-[#E2D5BE]/45 border border-[#C6A15B]/45 rounded-sm focus:outline-none focus:border-[#C6A15B]"
        })
      ),

      h(
        "div",
        { className: "pt-2 flex flex-col sm:flex-row gap-3" },
        h(
          "button",
          {
            type: "submit",
            className:
              "flex-1 py-3.5 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] bg-[#8D2028] text-[#FFFFFF] border border-[#C6A15B]/70 rounded-sm shadow-lg hover:bg-[#a1252e] transition-all"
          },
          "Send Event Enquiry on WhatsApp →"
        ),
        h(
          "a",
          {
            href: `tel:${config.contact.phoneClean}`,
            className:
              "py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#101C46] text-[#C6A15B] border border-[#C6A15B]/60 rounded-sm text-center hover:bg-[#C6A15B] hover:text-[#09132D] transition-all"
          },
          `Call ${config.contact.phoneDisplay}`
        )
      ),

      lawnsData.secondaryPhoneDisplay &&
        h(
          "p",
          { className: "text-[11px] text-[#E2D5BE]/75 text-center pt-1" },
          "Direct Event & Party Order Desk: ",
          h(
            "a",
            { href: `tel:${config.contact.phoneClean}`, className: "text-[#C6A15B] hover:underline font-medium" },
            config.contact.phoneDisplay
          ),
          "  •  ",
          h(
            "a",
            { href: `tel:${lawnsData.secondaryPhoneClean}`, className: "text-[#C6A15B] hover:underline font-medium" },
            lawnsData.secondaryPhoneDisplay
          )
        )
    );
  }

  // ==========================================================================
  // 1. HOMEPAGE FLAGSHIP SECTION — KUUBERA LAWNS SHOWCASE
  // ==========================================================================
  function LawnsShowcaseSection({ config, onExploreLawns, onEnquireEvent }) {
    const lawnsData = window.KUUBERA_LAWNS_DATA;
    const [activeEventIdx, setActiveEventIdx] = React.useState(0);
    const [lightboxOpen, setLightboxOpen] = React.useState(false);

    if (!lawnsData) return null;

    const activeEvent = lawnsData.eventTypes[activeEventIdx] || lawnsData.eventTypes[0];

    return h(
      "section",
      {
        id: "kuubera-lawns-section",
        className:
          "bg-[#09132D] text-[#F8F5ED] py-20 md:py-28 border-y border-[#C6A15B]/30 relative overflow-hidden"
      },
      // Subtle ambient radial depth
      h("div", {
        className:
          "absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,28,70,0.9),_rgba(9,19,45,1)_70%)] pointer-events-none"
      }),

      h(
        "div",
        { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        // Editorial Section Header
        h(
          "div",
          { className: "flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12" },
          h(
            "div",
            { className: "max-w-3xl" },
            h(
              "div",
              {
                className:
                  "inline-flex items-center gap-2.5 px-3.5 py-1 mb-4 rounded-sm bg-[#101C46] border border-[#C6A15B]/50"
              },
              h("span", { className: "w-1.5 h-1.5 rounded-full bg-[#C6A15B]" }),
              h(
                "span",
                { className: "text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A15B]" },
                lawnsData.eyebrow
              )
            ),
            h(
              "h2",
              {
                className:
                  "font-serif text-4xl sm:text-5xl md:text-6xl font-semibold uppercase tracking-[0.06em] text-[#F8F5ED] leading-[1.1]"
              },
              lawnsData.name
            ),
            h(
              "p",
              { className: "font-serif italic text-xl sm:text-2xl text-[#C6A15B] mt-2" },
              lawnsData.tagline
            )
          ),
          h(
            "div",
            { className: "flex flex-wrap items-center gap-3 shrink-0" },
            h(
              "button",
              {
                type: "button",
                onClick: onExploreLawns,
                className:
                  "px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] bg-[#8D2028] text-[#FFFFFF] border border-[#C6A15B]/70 rounded-sm shadow-lg hover:bg-[#a1252e] hover:-translate-y-0.5 transition-all"
              },
              "Explore Kuubera Lawns →"
            )
          )
        ),

        // Main Split Showcase Grid: Large Twilight Venue Photo (7 cols) + Curated Event Panel (5 cols)
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch" },
          // Left: Cinematic Twilight Photograph of Kuubera Lawns
          h(
            "div",
            {
              onClick: () => setLightboxOpen(true),
              role: "button",
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxOpen(true);
                }
              },
              "aria-label": "View Kuubera Lawns outdoor venue photograph in full screen",
              className:
                "lg:col-span-7 group relative rounded-sm overflow-hidden border border-[#C6A15B]/50 shadow-2xl cursor-zoom-in min-h-[340px] sm:min-h-[460px] flex flex-col justify-end bg-[#101C46]"
            },
            h("img", {
              src: lawnsData.heroImage,
              alt: "Kuubera Lawns — Open-air twilight courtyard with illuminated KUUBERA waterfall wall and banquet dining",
              loading: "lazy",
              className:
                "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            }),
            // Subtle bottom gradient only so the sunset sky & waterfall shine clearly
            h("div", {
              className:
                "absolute inset-0 bg-gradient-to-t from-[#09132D]/90 via-[#09132D]/15 to-transparent pointer-events-none"
            }),
            // Top-left venue badge
            h(
              "div",
              {
                className:
                  "absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-sm bg-[#09132D]/85 backdrop-blur-sm border border-[#C6A15B]/60 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]"
              },
              "Open-Air Courtyard & Lawns • Varve Budruk, Pune"
            ),
            // Bottom overlay plaque
            h(
              "div",
              { className: "relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4" },
              h(
                "div",
                null,
                h(
                  "p",
                  { className: "font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5ED]" },
                  "Twilight Gatherings & Grand Celebrations"
                ),
                h(
                  "p",
                  { className: "text-xs sm:text-sm text-[#E2D5BE] mt-1 max-w-lg" },
                  "Featuring our illuminated Kuubera waterfall wall, warm architectural lighting, and bespoke 100% pure vegetarian & Jain hospitality."
                )
              ),
              h(
                "span",
                {
                  className:
                    "self-start sm:self-end shrink-0 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest bg-[#101C46]/90 text-[#C6A15B] border border-[#C6A15B]/60 rounded-sm group-hover:bg-[#C6A15B] group-hover:text-[#09132D] transition-colors"
                },
                "Expand View ⤢"
              )
            )
          ),

          // Right: Interactive Occasions & Celebrations Selector Panel
          h(
            "div",
            {
              className:
                "lg:col-span-5 bg-[#101C46] border border-[#C6A15B]/40 rounded-sm p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-6"
            },
            h(
              "div",
              { className: "space-y-5" },
              h(
                "div",
                null,
                h(
                  "p",
                  { className: "text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A15B] mb-1.5" },
                  "OCCASIONS WE HOST"
                ),
                h(
                  "h3",
                  { className: "font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5ED]" },
                  "Crafted for Every Celebration"
                ),
                h(
                  "p",
                  { className: "text-xs sm:text-sm text-[#E2D5BE]/85 leading-relaxed mt-2" },
                  lawnsData.description
                )
              ),

              // Event Type Pills
              h(
                "div",
                { className: "flex flex-wrap gap-2" },
                lawnsData.eventTypes.map((ev, idx) => {
                  const isSelected = idx === activeEventIdx;
                  return h(
                    "button",
                    {
                      key: ev.id,
                      type: "button",
                      onClick: () => setActiveEventIdx(idx),
                      className: `px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider rounded-sm border transition-all ${
                        isSelected
                          ? "bg-[#C6A15B] text-[#09132D] border-[#C6A15B]"
                          : "bg-[#09132D]/70 text-[#E2D5BE] border-[#C6A15B]/35 hover:border-[#C6A15B]"
                      }`
                    },
                    ev.title.split(" & ")[0]
                  );
                })
              ),

              // Active Event Spotlight Card
              h(
                "div",
                { className: "p-5 bg-[#09132D]/80 border border-[#C6A15B]/40 rounded-sm space-y-3 transition-all" },
                h(
                  "div",
                  { className: "flex items-center gap-3" },
                  h(
                    "div",
                    {
                      className:
                        "w-10 h-10 rounded-sm bg-[#101C46] border border-[#C6A15B]/50 flex items-center justify-center shrink-0"
                    },
                    h(LawnsIcon, { type: activeEvent.icon })
                  ),
                  h(
                    "div",
                    null,
                    h("h4", { className: "font-serif text-xl font-semibold text-[#F8F5ED]" }, activeEvent.title),
                    h("p", { className: "text-[11px] uppercase tracking-wider text-[#C6A15B]" }, activeEvent.subtitle)
                  )
                ),
                h("p", { className: "text-xs sm:text-sm text-[#E2D5BE]/90 leading-relaxed" }, activeEvent.description),
                h(
                  "div",
                  { className: "flex flex-wrap gap-2 pt-1" },
                  activeEvent.highlights.map((hl) =>
                    h(
                      "span",
                      {
                        key: hl,
                        className:
                          "px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider bg-[#101C46] text-[#F8F5ED] border border-[#C6A15B]/30 rounded-sm"
                      },
                      `◆ ${hl}`
                    )
                  )
                )
              )
            ),

            // Bottom Action Buttons
            h(
              "div",
              { className: "pt-4 border-t border-[#C6A15B]/25 flex flex-col sm:flex-row gap-3" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => (onEnquireEvent ? onEnquireEvent(activeEvent.title) : onExploreLawns()),
                  className:
                    "flex-1 py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.2em] bg-[#8D2028] text-[#FFFFFF] border border-[#C6A15B]/70 rounded-sm hover:bg-[#a1252e] transition-all"
                },
                "Plan Your Event"
              ),
              h(
                "a",
                {
                  href: `tel:${config.contact.phoneClean}`,
                  className:
                    "py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#09132D] text-[#C6A15B] border border-[#C6A15B]/50 rounded-sm text-center hover:bg-[#C6A15B] hover:text-[#09132D] transition-all"
                },
                "Call Event Desk"
              )
            )
          )
        ),

        // 4-Column Venue Highlights Strip
        h(
          "div",
          { className: "mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" },
          lawnsData.venueHighlights.map((item) =>
            h(
              "div",
              {
                key: item.title,
                className:
                  "bg-[#101C46]/70 border border-[#C6A15B]/30 rounded-sm p-5 hover:border-[#C6A15B]/70 transition-all"
              },
              h(
                "div",
                {
                  className:
                    "w-9 h-9 rounded-sm bg-[#09132D] border border-[#C6A15B]/45 flex items-center justify-center mb-3.5"
                },
                h(LawnsIcon, { type: item.icon, className: "w-4 h-4 text-[#C6A15B]" })
              ),
              h("h4", { className: "font-serif text-lg font-semibold text-[#F8F5ED] mb-1.5" }, item.title),
              h("p", { className: "text-xs text-[#E2D5BE]/80 leading-relaxed" }, item.desc)
            )
          )
        )
      ),

      // Full-Screen Lightbox for Kuubera Lawns Photo
      lightboxOpen &&
        h(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Kuubera Lawns Venue Photograph",
            onClick: () => setLightboxOpen(false),
            className:
              "fixed inset-0 z-50 bg-[#09132D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          },
          h(
            "div",
            {
              onClick: (e) => e.stopPropagation(),
              className:
                "max-w-5xl w-full bg-[#101C46] border border-[#C6A15B]/70 rounded-sm overflow-hidden shadow-2xl"
            },
            h(
              "div",
              { className: "px-5 py-3.5 bg-[#09132D] border-b border-[#C6A15B]/35 flex items-center justify-between" },
              h("span", { className: "font-serif text-lg font-semibold text-[#C6A15B] tracking-wider uppercase" }, "KUUBERA LAWNS • Varve Budruk, Pune"),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setLightboxOpen(false),
                  className:
                    "px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[#8D2028] text-[#FFFFFF] border border-[#C6A15B]/60 rounded-sm"
                },
                "Close ✕"
              )
            ),
            h("img", {
              src: lawnsData.heroImage,
              alt: "Kuubera Lawns — Outdoor Events & Celebrations",
              className: "w-full max-h-[78vh] object-contain bg-[#09132D]"
            })
          )
        )
    );
  }

  // ==========================================================================
  // 2. DEDICATED FULL PAGE — KUUBERA LAWNS (EVENTS, CELEBRATIONS & BOOKING)
  // ==========================================================================
  function KuuberaLawnsPage({ config, onNavigate, initialEventType }) {
    const lawnsData = window.KUUBERA_LAWNS_DATA;
    const [selectedEventForForm, setSelectedEventForForm] = React.useState(
      initialEventType || "Weddings & Receptions"
    );

    if (!lawnsData) return null;

    const scrollToEnquiry = (eventTitle) => {
      if (eventTitle) setSelectedEventForForm(eventTitle);
      const el = document.getElementById("lawns-enquiry-form");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return h(
      "div",
      { className: "bg-[#09132D] text-[#F8F5ED]" },

      // Cinematic Hero Showcase of Kuubera Lawns
      h(
        "section",
        { className: "relative min-h-[75vh] flex items-end overflow-hidden border-b border-[#C6A15B]/35" },
        h("img", {
          src: lawnsData.heroImage,
          alt: "Kuubera Lawns — Open-air twilight celebration venue",
          className: "absolute inset-0 w-full h-full object-cover"
        }),
        h("div", {
          className:
            "absolute inset-0 bg-gradient-to-t from-[#09132D] via-[#09132D]/55 to-[#09132D]/35 pointer-events-none"
        }),
        h(
          "div",
          { className: "relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pb-20" },
          h(
            "div",
            { className: "max-w-3xl space-y-4 animate-heroEntrance" },
            h(
              "div",
              { className: "inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E2D5BE]" },
              h(
                "button",
                { type: "button", onClick: () => onNavigate("home"), className: "hover:text-[#C6A15B] transition-colors" },
                "HOME"
              ),
              h("span", { className: "text-[#C6A15B]" }, "◆"),
              h("span", { className: "text-[#C6A15B] font-semibold" }, "KUUBERA LAWNS")
            ),
            h(
              "h1",
              {
                className:
                  "font-serif text-4xl sm:text-6xl md:text-7xl font-semibold uppercase tracking-[0.06em] text-[#F8F5ED] leading-[1.08]"
              },
              lawnsData.headline
            ),
            h(
              "p",
              { className: "font-serif italic text-2xl sm:text-3xl text-[#C6A15B]" },
              lawnsData.tagline
            ),
            h(
              "p",
              { className: "text-sm sm:text-base text-[#F8F5ED]/90 leading-relaxed max-w-2xl" },
              lawnsData.description
            ),
            h(
              "div",
              { className: "pt-4 flex flex-wrap items-center gap-4" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => scrollToEnquiry("Weddings & Receptions"),
                  className:
                    "px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] bg-[#8D2028] text-[#FFFFFF] border border-[#C6A15B]/70 rounded-sm shadow-lg hover:bg-[#a1252e] transition-all"
                },
                "Enquire for an Event"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => onNavigate("menu"),
                  className:
                    "px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] bg-[#101C46]/85 text-[#F8F5ED] border border-[#C6A15B]/60 rounded-sm hover:bg-[#C6A15B] hover:text-[#09132D] transition-all backdrop-blur-sm"
                },
                "Explore Catering Menu"
              )
            )
          )
        )
      ),

      // Warm Ivory Editorial Section: 6 Event & Celebration Categories
      h(
        "section",
        { className: "bg-[#F8F5ED] text-[#09132D] py-20 md:py-28" },
        h(
          "div",
          { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
          h(
            "div",
            { className: "text-center max-w-3xl mx-auto mb-14" },
            h(
              "p",
              { className: "text-xs font-semibold uppercase tracking-[0.28em] text-[#8D2028] mb-2" },
              "EVENTS & OCCASIONS AT KUUBERA LAWNS"
            ),
            h(
              "h2",
              { className: "font-serif text-3xl sm:text-5xl font-semibold uppercase tracking-wide text-[#101C46]" },
              "Host Every Milestone With Grace"
            ),
            h(GoldOrnamentDivider, { className: "my-4" }),
            h(
              "p",
              { className: "text-sm sm:text-base text-[#09132D]/80 leading-relaxed" },
              "Whether you are planning a grand open-air wedding reception, a focused corporate dinner, or an intimate family festivity, our outdoor courtyard and pure vegetarian kitchen adapt effortlessly to your celebration."
            )
          ),

          h(
            "div",
            { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" },
            lawnsData.eventTypes.map((ev) =>
              h(
                "article",
                {
                  key: ev.id,
                  className:
                    "bg-[#FFFFFF] border border-[#C6A15B]/40 rounded-sm p-7 shadow-sm hover:shadow-xl hover:border-[#C6A15B] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-5"
                },
                h(
                  "div",
                  { className: "space-y-3.5" },
                  h(
                    "div",
                    { className: "flex items-center justify-between gap-3" },
                    h(
                      "div",
                      {
                        className:
                          "w-12 h-12 rounded-sm bg-[#101C46] border border-[#C6A15B]/60 flex items-center justify-center"
                      },
                      h(LawnsIcon, { type: ev.icon, className: "w-6 h-6 text-[#C6A15B]" })
                    ),
                    h(
                      "span",
                      { className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8D2028]" },
                      "Pure Veg & Jain"
                    )
                  ),
                  h("h3", { className: "font-serif text-2xl font-semibold text-[#101C46]" }, ev.title),
                  h("p", { className: "text-xs font-semibold uppercase tracking-wider text-[#C6A15B]" }, ev.subtitle),
                  h("p", { className: "text-sm text-[#09132D]/80 leading-relaxed" }, ev.description),
                  h(
                    "ul",
                    { className: "space-y-1.5 pt-2 border-t border-[#C6A15B]/25" },
                    ev.highlights.map((hl) =>
                      h(
                        "li",
                        { key: hl, className: "text-xs font-medium text-[#101C46] flex items-center gap-2" },
                        h("span", { className: "text-[#C6A15B]" }, "◆"),
                        hl
                      )
                    )
                  )
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => scrollToEnquiry(ev.title),
                    className:
                      "w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-[0.18em] bg-[#101C46] text-[#F8F5ED] border border-[#C6A15B]/50 rounded-sm hover:bg-[#8D2028] transition-colors"
                  },
                  `Enquire for ${ev.title.split(" & ")[0]} →`
                )
              )
            )
          )
        )
      ),

      // Deep Royal Blue Venue Highlights & Interactive Booking Enquiry Section
      h(
        "section",
        {
          id: "lawns-enquiry-form",
          className: "bg-[#101C46] text-[#F8F5ED] py-20 md:py-28 border-t border-[#C6A15B]/35"
        },
        h(
          "div",
          { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
          h(
            "div",
            { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" },
            // Left: Venue Highlights & Direct Contact Info (5 cols)
            h(
              "div",
              { className: "lg:col-span-5 space-y-6" },
              h(
                "div",
                null,
                h(
                  "p",
                  { className: "text-xs font-semibold uppercase tracking-[0.26em] text-[#C6A15B] mb-2" },
                  "PLAN YOUR GATHERING"
                ),
                h(
                  "h2",
                  { className: "font-serif text-3xl sm:text-4xl font-semibold uppercase text-[#F8F5ED]" },
                  "Begin Planning Your Celebration"
                ),
                h(
                  "p",
                  { className: "text-sm text-[#E2D5BE]/90 leading-relaxed mt-3" },
                  "Share your preferred date, event type, and guest estimate. Our Kuubera Lawns hospitality team will connect directly with you to arrange a site visit and craft a tailored pure vegetarian or Jain dining menu."
                )
              ),

              h(
                "div",
                { className: "space-y-3.5" },
                lawnsData.venueHighlights.map((hl) =>
                  h(
                    "div",
                    {
                      key: hl.title,
                      className: "flex items-start gap-3.5 p-4 bg-[#09132D]/75 border border-[#C6A15B]/30 rounded-sm"
                    },
                    h(
                      "div",
                      {
                        className:
                          "w-9 h-9 rounded-sm bg-[#101C46] border border-[#C6A15B]/50 flex items-center justify-center shrink-0 mt-0.5"
                      },
                      h(LawnsIcon, { type: hl.icon, className: "w-4 h-4 text-[#C6A15B]" })
                    ),
                    h(
                      "div",
                      null,
                      h("h4", { className: "font-serif text-lg font-semibold text-[#F8F5ED]" }, hl.title),
                      h("p", { className: "text-xs text-[#E2D5BE]/80 leading-relaxed mt-0.5" }, hl.desc)
                    )
                  )
                )
              ),

              // Venue Address & Party Order Notice
              h(
                "div",
                { className: "p-5 bg-[#09132D] border border-[#C6A15B]/45 rounded-sm space-y-2 text-xs text-[#E2D5BE]" },
                h("p", { className: "font-semibold uppercase tracking-[0.2em] text-[#C6A15B]" }, lawnsData.partyOrderNotice),
                h("p", null, config.contact.addressLines.join(" ")),
                h("p", { className: "text-[#F8F5ED] font-medium" }, `Open Daily: ${config.contact.openingHours}`)
              )
            ),

            // Right: Interactive Event Booking Enquiry Form (7 cols)
            h(
              "div",
              {
                className:
                  "lg:col-span-7 bg-[#09132D] border border-[#C6A15B]/55 rounded-sm p-6 sm:p-9 shadow-2xl"
              },
              h(
                "div",
                { className: "pb-5 mb-5 border-b border-[#C6A15B]/25" },
                h("h3", { className: "font-serif text-2xl sm:text-3xl font-semibold text-[#C6A15B]" }, "Kuubera Lawns Event Enquiry"),
                h(
                  "p",
                  { className: "text-xs text-[#E2D5BE]/80 mt-1" },
                  "Sends your occasion details straight to our team on WhatsApp (+91 90281 67333) for immediate assistance and site-visit scheduling."
                )
              ),
              h(LawnsEnquiryForm, {
                config,
                lawnsData,
                preselectedEvent: selectedEventForForm
              })
            )
          )
        )
      )
    );
  }

  window.KuuberaLawns = {
    LawnsShowcaseSection,
    KuuberaLawnsPage
  };
})();
