/**
 * ============================================================================
 * KUUBERA LAWNS — LUXURY OUTDOOR VENUE SHOWCASE & DEDICATED EVENTS PAGE
 * ============================================================================
 * Showcases Kuubera's new outdoor lawn & open-air courtyard for weddings,
 * corporate events, birthdays, anniversaries, festivities & party orders.
 * Uses refined contemporary Indian luxury palette (#10265C, #091735, #D4AF37,
 * #FFF9EF, #8B1726) and zero prices.
 * ============================================================================
 */

(function () {
  const h = React.createElement;
  const { GoldOrnamentDivider } = window.KuuberaBrand;
  const { submitEnquiry, EnquiryStatusBanner } = window.KuuberaEnquiry;

  // Bespoke Minimalist Antique-Gold SVG Icons for Events & Venue Highlights
  function LawnsIcon({ type, className = "w-5 h-5 text-[#D4AF37]" }) {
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

    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [result, setResult] = React.useState(null);

    React.useEffect(() => {
      if (preselectedEvent) {
        setForm((prev) => ({ ...prev, eventType: preselectedEvent }));
      }
    }, [preselectedEvent]);

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (isSubmitting) return;
      setIsSubmitting(true);
      const res = await submitEnquiry(
        {
          enquiryType: "Kuubera Lawns Event Enquiry",
          name: form.name,
          phone: form.phone,
          eventType: form.eventType,
          date: form.date,
          guests: form.guestEstimate,
          dietary: form.catering,
          message: form.notes
        },
        config
      );
      setResult(res);
      setIsSubmitting(false);
    };

    return h(
      "form",
      { onSubmit: handleSubmit, className: "space-y-4" },
      h(EnquiryStatusBanner, { result, config }),
      h(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
            "Your Name *"
          ),
          h("input", {
            type: "text",
            required: true,
            value: form.name,
            onChange: (e) => setForm({ ...form, name: e.target.value }),
            placeholder: "Full name",
            className:
              "w-full px-3.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] placeholder-[#E8D7A5]/45 border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
          })
        ),
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
            "Phone Number *"
          ),
          h("input", {
            type: "tel",
            required: true,
            value: form.phone,
            onChange: (e) => setForm({ ...form, phone: e.target.value }),
            placeholder: "+91 98XXX XXXXX",
            className:
              "w-full px-3.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] placeholder-[#E8D7A5]/45 border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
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
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
            "Type of Event *"
          ),
          h(
            "select",
            {
              value: form.eventType,
              onChange: (e) => setForm({ ...form, eventType: e.target.value }),
              className:
                "w-full px-3.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
            },
            [
              "Weddings & Receptions",
              "Corporate Events",
              "Birthdays & Anniversaries",
              "Festive Celebrations",
              "Family Gatherings",
              "Party Orders & Catering"
            ].map((ev) => h("option", { key: ev, value: ev }, ev))
          )
        ),
        h(
          "div",
          null,
          h(
            "label",
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
            "Preferred Date"
          ),
          h("input", {
            type: "date",
            value: form.date,
            onChange: (e) => setForm({ ...form, date: e.target.value }),
            className:
              "w-full px-3.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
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
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
            "Estimated Gathering"
          ),
          h(
            "select",
            {
              value: form.guestEstimate,
              onChange: (e) => setForm({ ...form, guestEstimate: e.target.value }),
              className:
                "w-full px-3.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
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
            { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
            "Catering Preference"
          ),
          h(
            "select",
            {
              value: form.catering,
              onChange: (e) => setForm({ ...form, catering: e.target.value }),
              className:
                "w-full px-3.5 py-2.5 text-sm bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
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
          { className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D7A5] mb-1.5" },
          "Event Vision / Special Requirements (Optional)"
        ),
        h("textarea", {
          rows: 2,
          value: form.notes,
          onChange: (e) => setForm({ ...form, notes: e.target.value }),
          placeholder: "Occasion timing, decor or menu notes...",
          className:
            "w-full px-3.5 py-2 text-sm bg-[#10265C] text-[#FFF9EF] placeholder-[#E8D7A5]/45 border border-[#D4AF37]/45 rounded-sm focus:outline-none focus:border-[#D4AF37]"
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
              "flex-1 py-3.5 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] bg-[#8B1726] text-[#FFFFFF] border border-[#D4AF37]/70 rounded-sm shadow-lg hover:bg-[#a1252e] disabled:opacity-60 transition-all"
          },
          isSubmitting ? "Submitting Event Enquiry..." : "Submit Event Enquiry →"
        ),
        h(
          "a",
          {
            href: `tel:${config.contact.phoneClean}`,
            className:
              "py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#10265C] text-[#D4AF37] border border-[#D4AF37]/60 rounded-sm text-center hover:bg-[#D4AF37] hover:text-[#091735] transition-all"
          },
          `Call ${config.contact.phoneDisplay}`
        )
      ),

      h(
        "p",
        { className: "text-[11px] text-[#E8D7A5]/75 text-center pt-1" },
        "Official Kuubera Lawns Enquiry Desk: ",
        h(
          "a",
          { href: `tel:${config.contact.phoneClean}`, className: "text-[#D4AF37] hover:underline font-medium" },
          config.contact.phoneDisplay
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
          "bg-[#091735] text-[#FFF9EF] py-20 md:py-28 border-y border-[#D4AF37]/30 relative overflow-hidden"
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
                  "inline-flex items-center gap-2.5 px-3.5 py-1 mb-4 rounded-sm bg-[#10265C] border border-[#D4AF37]/50"
              },
              h("span", { className: "w-1.5 h-1.5 rounded-full bg-[#D4AF37]" }),
              h(
                "span",
                { className: "text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]" },
                lawnsData.eyebrow
              )
            ),
            h(
              "h2",
              {
                className:
                  "font-serif text-4xl sm:text-5xl md:text-6xl font-semibold uppercase tracking-[0.06em] text-[#FFF9EF] leading-[1.1]"
              },
              lawnsData.name
            ),
            h(
              "p",
              { className: "font-serif italic text-xl sm:text-2xl text-[#D4AF37] mt-2" },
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
                  "px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] bg-[#8B1726] text-[#FFFFFF] border border-[#D4AF37]/70 rounded-sm shadow-lg hover:bg-[#a1252e] hover:-translate-y-0.5 transition-all"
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
                "lg:col-span-7 group relative rounded-sm overflow-hidden border border-[#D4AF37]/50 shadow-2xl cursor-zoom-in min-h-[340px] sm:min-h-[460px] flex flex-col justify-end bg-[#10265C]"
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
                "absolute inset-0 bg-gradient-to-t from-[#091735]/90 via-[#091735]/15 to-transparent pointer-events-none"
            }),
            // Top-left venue badge
            h(
              "div",
              {
                className:
                  "absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-sm bg-[#091735]/85 backdrop-blur-sm border border-[#D4AF37]/60 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]"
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
                  { className: "font-serif text-2xl sm:text-3xl font-semibold text-[#FFF9EF]" },
                  "Twilight Gatherings & Grand Celebrations"
                ),
                h(
                  "p",
                  { className: "text-xs sm:text-sm text-[#E8D7A5] mt-1 max-w-lg" },
                  "Featuring our illuminated Kuubera waterfall wall, warm architectural lighting, and bespoke 100% pure vegetarian & Jain hospitality."
                )
              ),
              h(
                "span",
                {
                  className:
                    "self-start sm:self-end shrink-0 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest bg-[#10265C]/90 text-[#D4AF37] border border-[#D4AF37]/60 rounded-sm group-hover:bg-[#D4AF37] group-hover:text-[#091735] transition-colors"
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
                "lg:col-span-5 bg-[#10265C] border border-[#D4AF37]/40 rounded-sm p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-6"
            },
            h(
              "div",
              { className: "space-y-5" },
              h(
                "div",
                null,
                h(
                  "p",
                  { className: "text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37] mb-1.5" },
                  "OCCASIONS WE HOST"
                ),
                h(
                  "h3",
                  { className: "font-serif text-2xl sm:text-3xl font-semibold text-[#FFF9EF]" },
                  "Crafted for Every Celebration"
                ),
                h(
                  "p",
                  { className: "text-xs sm:text-sm text-[#E8D7A5]/85 leading-relaxed mt-2" },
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
                          ? "bg-[#D4AF37] text-[#091735] border-[#D4AF37]"
                          : "bg-[#091735]/70 text-[#E8D7A5] border-[#D4AF37]/35 hover:border-[#D4AF37]"
                      }`
                    },
                    ev.title.split(" & ")[0]
                  );
                })
              ),

              // Active Event Spotlight Card
              h(
                "div",
                { className: "p-5 bg-[#091735]/80 border border-[#D4AF37]/40 rounded-sm space-y-3 transition-all" },
                h(
                  "div",
                  { className: "flex items-center gap-3" },
                  h(
                    "div",
                    {
                      className:
                        "w-10 h-10 rounded-sm bg-[#10265C] border border-[#D4AF37]/50 flex items-center justify-center shrink-0"
                    },
                    h(LawnsIcon, { type: activeEvent.icon })
                  ),
                  h(
                    "div",
                    null,
                    h("h4", { className: "font-serif text-xl font-semibold text-[#FFF9EF]" }, activeEvent.title),
                    h("p", { className: "text-[11px] uppercase tracking-wider text-[#D4AF37]" }, activeEvent.subtitle)
                  )
                ),
                h("p", { className: "text-xs sm:text-sm text-[#E8D7A5]/90 leading-relaxed" }, activeEvent.description),
                h(
                  "div",
                  { className: "flex flex-wrap gap-2 pt-1" },
                  activeEvent.highlights.map((hl) =>
                    h(
                      "span",
                      {
                        key: hl,
                        className:
                          "px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider bg-[#10265C] text-[#FFF9EF] border border-[#D4AF37]/30 rounded-sm"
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
              { className: "pt-4 border-t border-[#D4AF37]/25 flex flex-col sm:flex-row gap-3" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => (onEnquireEvent ? onEnquireEvent(activeEvent.title) : onExploreLawns()),
                  className:
                    "flex-1 py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.2em] bg-[#8B1726] text-[#FFFFFF] border border-[#D4AF37]/70 rounded-sm hover:bg-[#a1252e] transition-all"
                },
                "Plan Your Event"
              ),
              h(
                "a",
                {
                  href: `tel:${config.contact.phoneClean}`,
                  className:
                    "py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#091735] text-[#D4AF37] border border-[#D4AF37]/50 rounded-sm text-center hover:bg-[#D4AF37] hover:text-[#091735] transition-all"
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
                  "bg-[#10265C]/70 border border-[#D4AF37]/30 rounded-sm p-5 hover:border-[#D4AF37]/70 transition-all"
              },
              h(
                "div",
                {
                  className:
                    "w-9 h-9 rounded-sm bg-[#091735] border border-[#D4AF37]/45 flex items-center justify-center mb-3.5"
                },
                h(LawnsIcon, { type: item.icon, className: "w-4 h-4 text-[#D4AF37]" })
              ),
              h("h4", { className: "font-serif text-lg font-semibold text-[#FFF9EF] mb-1.5" }, item.title),
              h("p", { className: "text-xs text-[#E8D7A5]/80 leading-relaxed" }, item.desc)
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
              "fixed inset-0 z-50 bg-[#091735]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          },
          h(
            "div",
            {
              onClick: (e) => e.stopPropagation(),
              className:
                "max-w-5xl w-full bg-[#10265C] border border-[#D4AF37]/70 rounded-sm overflow-hidden shadow-2xl"
            },
            h(
              "div",
              { className: "px-5 py-3.5 bg-[#091735] border-b border-[#D4AF37]/35 flex items-center justify-between" },
              h("span", { className: "font-serif text-lg font-semibold text-[#D4AF37] tracking-wider uppercase" }, "KUUBERA LAWNS • Varve Budruk, Pune"),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setLightboxOpen(false),
                  className:
                    "px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[#8B1726] text-[#FFFFFF] border border-[#D4AF37]/60 rounded-sm"
                },
                "Close ✕"
              )
            ),
            h("img", {
              src: lawnsData.heroImage,
              alt: "Kuubera Lawns — Outdoor Events & Celebrations",
              className: "w-full max-h-[78vh] object-contain bg-[#091735]"
            })
          )
        )
    );
  }

  // ==========================================================================
  // 2. DEDICATED FULL PAGE — KUUBERA LAWNS (MINIMAL, COMPACT & PHOTOGRAPHY-LED)
  // ==========================================================================
  const MINIMAL_LAWNS_EVENTS = [
    { id: "weddings", title: "Weddings & Receptions", icon: "rings" },
    { id: "corporate", title: "Corporate Events", icon: "briefcase" },
    { id: "birthdays", title: "Birthdays & Anniversaries", icon: "cake" },
    { id: "festivities", title: "Festive Celebrations", icon: "sparkle" },
    { id: "family", title: "Family Gatherings", icon: "users" },
    { id: "catering", title: "Party Orders & Catering", icon: "dining" }
  ];

  const COMPACT_VENUE_HIGHLIGHTS = [
    { label: "Illuminated Waterfall", icon: "waterfall" },
    { label: "Pure Veg & Jain", icon: "leaf" },
    { label: "Outdoor Seating", icon: "layout" },
    { label: "NH-48 Location", icon: "pin" }
  ];

  const VENUE_PHOTO_STRIP = [
    {
      src: "./assets/images/kuubera-lawns-wedding.jpg",
      alt: "Kuubera Lawns — Daytime floral wedding mandap and waterfall wall"
    },
    {
      src: "./assets/images/kuubera-lawns-corporate.jpg",
      alt: "Kuubera Lawns — Twilight corporate dining courtyard with illuminated waterfall"
    },
    {
      src: "./assets/images/kuubera-lawns-birthday.jpg",
      alt: "Kuubera Lawns — Evening birthday celebration stage and candlelit banquet tables"
    }
  ];

  function KuuberaLawnsPage({ config, onNavigate, initialEventType }) {
    const lawnsData = window.KUUBERA_LAWNS_DATA;
    const validInitial = MINIMAL_LAWNS_EVENTS.some((e) => e.title === initialEventType)
      ? initialEventType
      : "Weddings & Receptions";
    const [selectedEventForForm, setSelectedEventForForm] = React.useState(validInitial);
    const [lightboxPhoto, setLightboxPhoto] = React.useState(null);

    if (!lawnsData) return null;

    const scrollToEnquiry = (eventTitle) => {
      if (eventTitle) setSelectedEventForForm(eventTitle);
      const el = document.getElementById("lawns-enquiry-form");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return h(
      "div",
      { className: "bg-[#091735] text-[#FFF9EF]" },

      // 1. Photography-Led Compact Full-Bleed Hero
      h(
        "section",
        { className: "relative min-h-[52vh] sm:min-h-[60vh] flex items-end overflow-hidden" },
        h("img", {
          src: lawnsData.heroImage,
          alt: "Kuubera Lawns — Open-air twilight celebration venue with illuminated waterfall wall",
          onClick: () =>
            setLightboxPhoto({
              src: lawnsData.heroImage,
              alt: "Kuubera Lawns — Open-Air Twilight Courtyard"
            }),
          className: "absolute inset-0 w-full h-full object-cover cursor-zoom-in"
        }),
        h("div", {
          className:
            "absolute inset-0 bg-gradient-to-t from-[#091735] via-[#091735]/35 to-transparent pointer-events-none"
        }),
        h(
          "div",
          { className: "relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:pb-12" },
          h(
            "div",
            { className: "flex flex-col md:flex-row md:items-end justify-between gap-5 animate-heroEntrance" },
            h(
              "div",
              { className: "space-y-2" },
              h(
                "div",
                { className: "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#E8D7A5]" },
                h(
                  "button",
                  { type: "button", onClick: () => onNavigate("home"), className: "hover:text-[#D4AF37] transition-colors" },
                  "HOME"
                ),
                h("span", { className: "text-[#D4AF37]" }, "◆"),
                h("span", { className: "text-[#D4AF37] font-semibold" }, "KUUBERA LAWNS")
              ),
              h(
                "h1",
                {
                  className:
                    "font-serif text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.08em] text-[#FFF9EF] leading-none drop-shadow-[0_4px_20px_rgba(9,23,53,0.9)]"
                },
                "KUUBERA LAWNS"
              ),
              h(
                "p",
                { className: "font-display italic text-lg sm:text-2xl text-[#D4AF37] tracking-wide" },
                "Celebrate Under the Open Sky"
              )
            ),
            h(
              "div",
              { className: "flex items-center gap-3 shrink-0" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => scrollToEnquiry("Weddings & Receptions"),
                  className:
                    "px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] bg-[#8B1726] text-[#FFF9EF] border border-[#D4AF37] rounded-sm shadow-lg hover:bg-[#a31c2d] transition-all"
                },
                "ENQUIRE NOW"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => onNavigate("menu"),
                  className:
                    "px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] bg-[#10265C]/85 text-[#FFF9EF] border border-[#D4AF37]/60 rounded-sm hover:bg-[#D4AF37] hover:text-[#091735] transition-all backdrop-blur-sm"
                },
                "VIEW MENU"
              )
            )
          )
        )
      ),

      // 2. Single Compact Venue Highlights Icon Strip (No descriptions or individual boxes)
      h(
        "div",
        {
          className:
            "bg-[#091735] border-y border-[#D4AF37]/45"
        },
        h(
          "div",
          {
            className:
              "max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4 grid grid-cols-2 md:grid-cols-4 gap-y-2.5 gap-x-2 sm:gap-x-4 md:gap-0 md:divide-x md:divide-[#D4AF37]/25"
          },
          COMPACT_VENUE_HIGHLIGHTS.map((item) =>
            h(
              "div",
              {
                key: item.label,
                className: "flex items-center justify-center gap-1.5 sm:gap-2.5 px-1 sm:px-2 min-w-0"
              },
              h(LawnsIcon, { type: item.icon, className: "w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#D4AF37] shrink-0" }),
              h(
                "span",
                {
                  className:
                    "text-[10px] sm:text-xs font-semibold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-[#FFF9EF] leading-tight sm:whitespace-nowrap text-center"
                },
                item.label
              )
            )
          )
        )
      ),

      // 3. Compact Ivory Section: Venue Photography Strip + 6 Minimal Event Cards (3x2 Desktop / 2x3 Mobile)
      h(
        "section",
        { className: "bg-[#FFF9EF] text-[#091735] py-10 sm:py-14" },
        h(
          "div",
          { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12" },

          // Venue Photography Strip (Primary Visual Attraction)
          h(
            "div",
            { className: "grid grid-cols-3 gap-2.5 sm:gap-4" },
            VENUE_PHOTO_STRIP.map((photo) =>
              h(
                "button",
                {
                  key: photo.src,
                  type: "button",
                  onClick: () => setLightboxPhoto(photo),
                  "aria-label": `Expand ${photo.alt}`,
                  className:
                    "group relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D4AF37]/50 bg-[#091735] shadow-md cursor-zoom-in focus:outline-none focus:border-[#D4AF37]"
                },
                h("img", {
                  src: photo.src,
                  alt: photo.alt,
                  loading: "lazy",
                  className:
                    "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                })
              )
            )
          ),

          // Minimal Event Cards Grid: 3x2 Desktop, 2x3 Mobile
          h(
            "div",
            null,
            h(
              "div",
              { className: "text-center mb-6 sm:mb-8" },
              h(
                "h2",
                {
                  className:
                    "font-serif text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.08em] text-[#10265C]"
                },
                "EVENTS & CELEBRATIONS"
              ),
              h(GoldOrnamentDivider, { className: "mt-2.5" })
            ),

            h(
              "div",
              { className: "grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4" },
              MINIMAL_LAWNS_EVENTS.map((ev) =>
                h(
                  "article",
                  {
                    key: ev.id,
                    className:
                      "group bg-[#FFFFFF] border border-[#D4AF37]/45 hover:border-[#D4AF37] rounded-sm px-3 py-3.5 sm:px-5 sm:py-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center justify-center text-center gap-2.5"
                  },
                  h(
                    "div",
                    {
                      className:
                        "w-10 h-10 rounded-sm bg-[#10265C] border border-[#D4AF37]/70 flex items-center justify-center shrink-0"
                    },
                    h(LawnsIcon, { type: ev.icon, className: "w-5 h-5 text-[#D4AF37]" })
                  ),
                  h(
                    "h3",
                    {
                      className:
                        "font-serif text-sm sm:text-lg font-bold text-[#10265C] leading-snug"
                    },
                    ev.title
                  )
                )
              )
            ),

            // Single Prominent Central Enquiry Button Below Grid
            h(
              "div",
              { className: "mt-7 sm:mt-8 text-center" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => scrollToEnquiry(),
                  className:
                    "inline-flex items-center justify-center gap-2.5 px-7 sm:px-10 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] bg-[#10265C] text-[#D4AF37] border-2 border-[#D4AF37] rounded-sm shadow-[0_10px_28px_rgba(16,38,92,0.28)] hover:bg-[#091735] hover:text-[#FFF9EF] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                },
                "ENQUIRE FOR YOUR EVENT →"
              )
            )
          )
        )
      ),

      // 4. Compact Royal Blue Event Enquiry Section (Venue Photo + Preserved Enquiry Form)
      h(
        "section",
        {
          id: "lawns-enquiry-form",
          className: "bg-[#10265C] text-[#FFF9EF] py-10 sm:py-14 border-t border-[#D4AF37]/40"
        },
        h(
          "div",
          { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
          h(
            "div",
            { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch" },
            // Left: Venue Photograph & Essential Contact Bar (5 cols)
            h(
              "div",
              {
                className:
                  "lg:col-span-5 relative rounded-sm overflow-hidden border border-[#D4AF37]/55 bg-[#091735] shadow-xl flex flex-col justify-between min-h-[240px] lg:min-h-0"
              },
              h(
                "div",
                { className: "relative flex-1 min-h-[200px] overflow-hidden" },
                h("img", {
                  src: lawnsData.heroImage,
                  alt: "Kuubera Lawns twilight venue setup",
                  loading: "lazy",
                  onClick: () =>
                    setLightboxPhoto({
                      src: lawnsData.heroImage,
                      alt: "Kuubera Lawns — Twilight Venue Setup"
                    }),
                  className: "w-full h-full object-cover cursor-zoom-in hover:scale-105 transition-transform duration-700"
                }),
                h("div", {
                  className:
                    "absolute inset-0 bg-gradient-to-t from-[#091735] via-transparent to-transparent pointer-events-none"
                })
              ),
              h(
                "div",
                { className: "p-4 sm:p-5 bg-[#091735] border-t border-[#D4AF37]/35 space-y-1.5 text-xs" },
                h(
                  "p",
                  { className: "font-serif text-lg font-bold text-[#D4AF37] uppercase tracking-wider" },
                  "Book Kuubera Lawns"
                ),
                h(
                  "p",
                  { className: "text-[#E8D7A5]/90" },
                  "Gat No. 91, Varve Budruk, Near Khed Shivapur (NH-48), Pune"
                ),
                h(
                  "div",
                  { className: "flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[#FFF9EF] font-medium" },
                  h("span", null, config.contact.openingHours),
                  h(
                    "a",
                    {
                      href: `tel:${config.contact.phoneClean}`,
                      className: "text-[#D4AF37] hover:underline font-semibold"
                    },
                    config.contact.phoneDisplay
                  )
                )
              )
            ),

            // Right: Preserved Interactive Event Booking Enquiry Form (7 cols)
            h(
              "div",
              {
                className:
                  "lg:col-span-7 bg-[#091735] border border-[#D4AF37]/55 rounded-sm p-5 sm:p-7 shadow-2xl"
              },
              h(
                "div",
                { className: "pb-3.5 mb-4 border-b border-[#D4AF37]/25" },
                h(
                  "h2",
                  { className: "font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]" },
                  "Event Enquiry"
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
      ),

      // Lightbox Modal for Venue Photographs
      lightboxPhoto &&
        h(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": lightboxPhoto.alt,
            onClick: () => setLightboxPhoto(null),
            className:
              "fixed inset-0 z-50 bg-[#091735]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          },
          h(
            "div",
            {
              onClick: (e) => e.stopPropagation(),
              className:
                "max-w-5xl w-full bg-[#10265C] border border-[#D4AF37]/75 rounded-sm overflow-hidden shadow-2xl"
            },
            h(
              "div",
              { className: "px-5 py-3 bg-[#091735] border-b border-[#D4AF37]/35 flex items-center justify-between gap-4" },
              h(
                "span",
                { className: "font-serif text-base sm:text-lg font-semibold text-[#D4AF37] uppercase tracking-wider truncate" },
                "KUUBERA LAWNS"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setLightboxPhoto(null),
                  className:
                    "px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[#8B1726] text-[#FFF9EF] border border-[#D4AF37]/60 rounded-sm"
                },
                "Close ✕"
              )
            ),
            h("img", {
              src: lightboxPhoto.src,
              alt: lightboxPhoto.alt,
              className: "w-full max-h-[80vh] object-contain bg-[#091735]"
            })
          )
        )
    );
  }

  window.KuuberaLawns = {
    LawnsShowcaseSection,
    KuuberaLawnsPage
  };
})();
