/**
 * ============================================================================
 * KUUBERA PURE VEG — HERO SECTION (WITH VIDEO CAROUSEL), 24-REEL SHOWCASE,
 * ABOUT KUUBERA & SPECIAL EXPERIENCE SECTION
 * ============================================================================
 */

(function () {
  const h = React.createElement;
  const { KuuberaLogo, GoldOrnamentDivider, FeatureGoldIcon, KuuberaPhotoSlot } = window.KuuberaBrand;

  const ABOUT_FEATURES = [
    { title: "Pure Vegetarian & Jain", icon: "leaf" },
    { title: "Multi-Cuisine Dining", icon: "cloche" },
    { title: "Family-Friendly Ambience", icon: "family" },
    { title: "Freshly Prepared Food", icon: "flame" },
    { title: "Comfortable Seating", icon: "palace" },
    { title: "Warm Hospitality", icon: "heartHands" }
  ];

  const ABOUT_HIGHLIGHT_CARDS = [
    {
      title: "Clean Kitchen & Dining",
      desc: "Clean surroundings and hygienic food preparation."
    },
    {
      title: "Authentic Jain Options",
      desc: "Freshly prepared Jain delicacies."
    },
    {
      title: "Prime Highway Location",
      desc: "Near Khed Shivapur, Pune–Satara Highway."
    }
  ];

  // Minimalist Gold Outline Icons for the 6 Homepage Quick-Navigation Cards (Enlarged for Crisp Visibility)
  function NavCardIcon({ type }) {
    const paths = {
      story: [
        h("path", { key: 1, d: "M4 19.5A2.5 2.5 0 016.5 17H20", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
        h("path", { key: 2, d: "M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z", stroke: "currentColor", strokeWidth: "1.8" })
      ],
      menu: [
        h("path", { key: 1, d: "M4 17h16M6 17c0-4 2.7-7 6-7s6 3 6 7M12 10V8M3 20h18", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" })
      ],
      gallery: [
        h("rect", { key: 1, x: "3", y: "5", width: "18", height: "14", rx: "2", stroke: "currentColor", strokeWidth: "1.8" }),
        h("circle", { key: 2, cx: "8.5", cy: "10.5", r: "1.5", stroke: "currentColor", strokeWidth: "1.7" }),
        h("path", { key: 3, d: "M21 15l-5-5L5 19", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" })
      ],
      reviews: [
        h("path", { key: 1, d: "M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round" })
      ],
      contact: [
        h("path", { key: 1, d: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1113 0c0 5.4-6.5 11-6.5 11z", stroke: "currentColor", strokeWidth: "1.8" }),
        h("circle", { key: 2, cx: "12", cy: "10", r: "2.2", stroke: "currentColor", strokeWidth: "1.8" })
      ],
      book: [
        h("rect", { key: 1, x: "3", y: "5", width: "18", height: "16", rx: "2", stroke: "currentColor", strokeWidth: "1.8" }),
        h("path", { key: 2, d: "M16 3v4M8 3v4M3 10h18", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" })
      ]
    };

    return h(
      "svg",
      { viewBox: "0 0 24 24", fill: "none", className: "w-[18px] h-[18px] md:w-7 md:h-7 text-[#E8D7A5] md:text-[#D4AF37] group-hover:text-[#D4AF37] group-hover:scale-110 transition-all duration-300", "aria-hidden": "true" },
      paths[type] || paths.story
    );
  }

  const HOME_NAV_CARDS = [
    { id: "about", path: "/about", label: "OUR STORY", sub: "Philosophy & Dining", icon: "story" },
    { id: "menu", path: "/menu", label: "OUR MENU", sub: "14 Pure Veg Categories", icon: "menu" },
    { id: "gallery", path: "/gallery", label: "GALLERY", sub: "Ambience & Delicacies", icon: "gallery" },
    { id: "reviews", path: "/reviews", label: "REVIEWS", sub: "4.6 ★ Guest Stories", icon: "reviews" },
    { id: "contact", path: "/contact", label: "CONTACT", sub: "Varve Budruk, Pune", icon: "contact" },
    { id: "book", path: "/book", label: "BOOK A TABLE", sub: "Reservation Enquiry", icon: "book" }
  ];

  const MOBILE_MINIMAL_NAV = [
    { id: "about", path: "/about", label: "STORY", icon: "story" },
    { id: "gallery", path: "/gallery", label: "GALLERY", icon: "gallery" },
    { id: "reviews", path: "/reviews", label: "REVIEWS", icon: "reviews" },
    { id: "contact", path: "/contact", label: "CONTACT", icon: "contact" }
  ];

  // 3. HOMEPAGE — FULL-SCREEN ACTUAL AMBIENCE PHOTOGRAPH
  //    Desktop (md+): Preserved full-screen layout with 6 nav cards
  //    Mobile (< md): Understated Taj / Oberoi / Four Seasons luxury layout (zero clutter, zero duplicate CTAs)
  function HeroSection({ config, onNavigate, onExploreKuubera, onExploreMenu }) {
    const heroPhoto =
      (config.brandImages && config.brandImages.heroBackground && config.brandImages.heroBackground.imageUrl) ||
      "./assets/images/kuubera-hero-interior.webp";

    return h(
      "section",
      {
        className:
          "relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#091735] text-[#FFF9EF] pt-16 md:pt-24 pb-5 md:pb-7 px-5 sm:px-6 lg:px-10"
      },
      // Full-Screen Edge-to-Edge Actual Kuubera Restaurant Ambience Photograph
      h("div", {
        role: "img",
        "aria-label": "Kuubera Pure Veg actual restaurant dining hall interior overlooking greenery at Varve Budruk, Pune",
        style: {
          backgroundImage: `url('${heroPhoto}')`,
          backgroundSize: "cover",
          backgroundPosition: "center center"
        },
        className: "absolute inset-0 w-full h-full animate-subtleZoom pointer-events-none"
      }),

      // Cinematic Midnight Navy Overlay — Refined Calm Contrast on Mobile, Preserved Vignette on Desktop
      h("div", {
        className:
          "absolute inset-0 bg-gradient-to-b from-[#091735]/80 via-[#091735]/45 to-[#091735]/95 md:from-[#091735]/70 md:via-[#091735]/38 md:to-[#091735]/90 pointer-events-none"
      }),

      // Subtle Gold Architectural Frame (Desktop only)
      h("div", {
        className:
          "hidden md:block absolute inset-x-5 top-20 bottom-5 border border-[#D4AF37]/25 pointer-events-none z-10",
        "aria-hidden": "true"
      }),

      // DESKTOP Top Subtle Location & Kuubera Lawns Bar (Hidden on Mobile — replaced by understated typography)
      h(
        "div",
        { className: "hidden md:flex relative z-20 max-w-7xl mx-auto w-full flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E8D7A5]" },
        h(
          "div",
          { className: "inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#091735]/65 backdrop-blur-sm border border-[#D4AF37]/35" },
          h("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400" }),
          h("span", null, "Pure Vegetarian & Jain Dining • Varve Budruk, Pune")
        ),
        h(
          "a",
          {
            href: "/lawns",
            onClick: (e) => {
              e.preventDefault();
              if (onNavigate) onNavigate("lawns");
            },
            className:
              "inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#10265C]/80 backdrop-blur-sm border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#091735] transition-all font-semibold"
          },
          h("span", { className: "px-1.5 py-0.5 text-[9px] bg-[#8B1726] text-[#FFF9EF] rounded-sm" }, "NEW"),
          "Kuubera Lawns — Outdoor Events →"
        )
      ),

      // ==================== MOBILE LUXURY HERO (< md) ====================
      h(
        "div",
        { className: "md:hidden relative z-20 flex-1 flex flex-col justify-between pt-6 pb-2 animate-heroEntrance" },
        // Top whisper-quiet location line (no box, no border, no badge)
        h(
          "p",
          { className: "text-center text-[10px] font-medium uppercase tracking-[0.28em] text-[#E8D7A5]/75" },
          "Pure Veg & Jain  ·  Varve Budruk, Pune"
        ),

        // Centered Luxury Focal Stack with Generous Negative Space
        h(
          "div",
          { className: "my-auto text-center px-2 py-8" },
          h(
            "h1",
            {
              className:
                "font-serif text-[2.65rem] sm:text-5xl font-semibold uppercase tracking-[0.22em] pl-[0.22em] leading-none text-[#E8D7A5]"
            },
            "KUUBERA"
          ),
          h("div", {
            className: "h-[1px] w-12 bg-[#D4AF37]/55 mx-auto my-4",
            "aria-hidden": "true"
          }),
          h(
            "h2",
            {
              className:
                "font-serif text-[13px] sm:text-base font-medium uppercase tracking-[0.24em] text-[#FFF9EF]/90 leading-relaxed"
            },
            "An Experience Beyond Ordinary"
          ),
          h(
            "p",
            {
              className:
                "font-display italic text-base sm:text-lg text-[#E8D7A5]/80 font-normal tracking-wide mt-2 mb-9"
            },
            "Where Every Meal Becomes a Royal Experience."
          ),

          // Single Restrained Burgundy Primary CTA (No duplicate buttons)
          h(
            "div",
            { className: "flex flex-col items-center gap-5" },
            h(
              "a",
              {
                href: "/menu",
                onClick: (e) => {
                  e.preventDefault();
                  if (onExploreMenu) onExploreMenu();
                  else if (onNavigate) onNavigate("menu");
                },
                className:
                  "inline-flex items-center justify-center px-9 py-3.5 text-[11px] font-medium tracking-[0.26em] uppercase bg-[#8B1726]/95 text-[#FFF9EF] border border-[#D4AF37]/55 rounded-sm hover:bg-[#8B1726] active:scale-[0.99] transition-all duration-300"
              },
              "EXPLORE OUR MENU"
            ),

            // Subtle Understated Editorial Link to Kuubera Lawns (replaces bulky banner)
            h(
              "a",
              {
                href: "/lawns",
                onClick: (e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate("lawns");
                },
                className:
                  "inline-flex items-center gap-2 text-[11px] font-normal tracking-[0.22em] uppercase text-[#E8D7A5]/85 hover:text-[#D4AF37] border-b border-[#D4AF37]/35 pb-1 transition-colors"
              },
              "Kuubera Lawns  ·  Outdoor Events →"
            )
          )
        ),

        // Bottom Minimalist Borderless Navigation Strip (Icons + Titles + Subtle Hairline Dividers Only)
        h(
          "nav",
          {
            "aria-label": "Quick Page Navigation",
            className: "w-full border-t border-[#D4AF37]/25 pt-4 pb-1"
          },
          h(
            "div",
            { className: "grid grid-cols-4 divide-x divide-[#D4AF37]/20" },
            MOBILE_MINIMAL_NAV.map((item) =>
              h(
                "a",
                {
                  key: item.id,
                  href: item.path,
                  onClick: (e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate(item.id);
                  },
                  className:
                    "group flex flex-col items-center justify-center gap-1.5 py-1.5 px-1 text-center transition-colors"
                },
                h(NavCardIcon, { type: item.icon }),
                h(
                  "span",
                  {
                    className:
                      "font-serif text-[10px] font-medium uppercase tracking-[0.16em] text-[#FFF9EF]/90 group-hover:text-[#D4AF37] transition-colors"
                  },
                  item.label
                )
              )
            )
          )
        )
      ),

      // ==================== DESKTOP HERO (md+ — 100% PRESERVED) ====================
      h(
        "div",
        { className: "hidden md:block relative z-20 max-w-5xl mx-auto text-center my-auto py-7 animate-heroEntrance" },
        // 1. MAIN FOCAL BRAND WORDMARK: KUUBERA
        h(
          "h1",
          {
            className:
              "font-serif text-7xl md:text-8xl lg:text-[6.25rem] font-bold uppercase tracking-[0.18em] leading-none kuubera-hero-wordmark pl-[0.18em]"
          },
          "KUUBERA"
        ),

        h(GoldOrnamentDivider, { className: "my-5" }),

        // 2. SMALLER ELEGANT SUBHEADING
        h(
          "h2",
          {
            className:
              "font-serif text-2xl md:text-[1.75rem] font-semibold uppercase tracking-[0.22em] text-[#FFF9EF] drop-shadow-[0_3px_14px_rgba(9,23,53,0.95)]"
          },
          "AN EXPERIENCE BEYOND ORDINARY"
        ),

        // 3. SUPPORTING ITALIC SERIF TAGLINE
        h(
          "p",
          {
            className:
              "font-display italic text-xl md:text-2xl text-[#E8D7A5] font-medium tracking-wide mt-3 mb-8 drop-shadow-[0_2px_12px_rgba(9,23,53,0.95)]"
          },
          "\"Where Every Meal Becomes a Royal Experience.\""
        ),

        // 4. TWO PRIMARY ACTION BUTTONS
        h(
          "div",
          { className: "flex flex-row items-center justify-center gap-5" },
          h(
            "a",
            {
              href: "/about",
              onClick: (e) => {
                e.preventDefault();
                if (onExploreKuubera) onExploreKuubera();
                else if (onNavigate) onNavigate("about");
              },
              className:
                "min-w-[220px] px-7 py-3.5 text-sm font-semibold tracking-[0.22em] uppercase bg-[#10265C]/90 text-[#FFF9EF] border border-[#D4AF37] rounded-sm backdrop-blur-sm shadow-lg hover:bg-[#D4AF37] hover:text-[#091735] hover:-translate-y-0.5 transition-all duration-300"
            },
            "EXPLORE KUUBERA"
          ),
          h(
            "a",
            {
              href: "/menu",
              onClick: (e) => {
                e.preventDefault();
                if (onExploreMenu) onExploreMenu();
                else if (onNavigate) onNavigate("menu");
              },
              className:
                "min-w-[220px] px-7 py-3.5 text-sm font-semibold tracking-[0.22em] uppercase bg-[#8B1726] text-[#FFF9EF] border border-[#D4AF37] rounded-sm shadow-[0_8px_24px_rgba(139,23,38,0.55)] hover:bg-[#a31c2d] hover:-translate-y-0.5 transition-all duration-300"
            },
            "EXPLORE OUR MENU"
          )
        )
      ),

      // 5. DESKTOP SIX NAVIGATION CARDS (md+ — 100% PRESERVED)
      h(
        "div",
        { className: "hidden md:block relative z-20 max-w-7xl mx-auto w-full pt-4" },
        h(
          "div",
          {
            className:
              "grid grid-cols-3 lg:grid-cols-6 gap-3.5"
          },
          HOME_NAV_CARDS.map((card) =>
            h(
              "a",
              {
                key: card.id,
                href: card.path,
                onClick: (e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate(card.id);
                },
                className:
                  "group flex flex-col items-center justify-center text-center px-3.5 py-5 rounded-sm bg-[#091735]/84 hover:bg-[#10265C]/95 backdrop-blur-md border border-[#D4AF37]/55 hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_24px_rgba(9,23,53,0.6)]"
              },
              h(NavCardIcon, { type: card.icon }),
              h(
                "span",
                {
                  className:
                    "mt-2.5 font-serif text-base md:text-[17px] font-bold uppercase tracking-[0.14em] text-[#FFF9EF] group-hover:text-[#D4AF37] transition-colors leading-snug"
                },
                card.label
              ),
              h(
                "span",
                { className: "text-xs font-medium text-[#E8D7A5]/90 mt-1 leading-tight" },
                card.sub
              )
            )
          )
        )
      )
    );
  }

  // 4. ABOUT KUUBERA SECTION (Minimal Editorial Layout + 6 Compact Pillars)
  function AboutSection({ config, isFullPage = false, onNavigate }) {
    const aboutImg = config.brandImages && config.brandImages.aboutSectionPhoto;

    return h(
      "section",
      {
        id: "about-section",
        className: "bg-[#FFF9EF] text-[#091735] pt-8 sm:pt-10 pb-10 sm:pb-14 relative overflow-hidden"
      },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" },
          // Left Column: Framed Photograph Showcase (5 cols)
          h(
            "div",
            { className: "lg:col-span-5 relative group" },
            h("div", {
              className:
                "absolute -inset-2.5 border-2 border-[#D4AF37]/45 translate-x-2.5 translate-y-2.5 pointer-events-none hidden sm:block"
            }),
            h(
              "div",
              { className: "relative shadow-xl border border-[#D4AF37] bg-[#091735]" },
              h(KuuberaPhotoSlot, {
                imageUrl: (aboutImg && aboutImg.imageUrl) || "./assets/images/kuubera-window-dining.webp",
                title: (aboutImg && aboutImg.title) || "Kuubera Pure Veg Dining Ambience",
                recommendedPath: (aboutImg && aboutImg.recommendedPath) || "assets/images/kuubera-window-dining.webp",
                className: "w-full h-[280px] sm:h-[340px]"
              }),
              // Royal Corner Caption Plaque
              h(
                "div",
                {
                  className:
                    "bg-[#10265C] text-[#FFF9EF] px-4 py-3 border-t border-[#D4AF37] flex items-center justify-between"
                },
                h(
                  "div",
                  null,
                  h(
                    "p",
                    { className: "font-serif text-sm font-bold text-[#D4AF37] tracking-wider uppercase" },
                    "Gat No. 91, Varve Budruk"
                  ),
                  h(
                    "p",
                    { className: "text-xs text-[#E8D7A5]" },
                    "Near Khed Shivapur, Pune"
                  )
                ),
                h(
                  "span",
                  {
                    className:
                      "px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-[#091735] text-[#D4AF37] border border-[#D4AF37]/50"
                  },
                  "Pure Veg"
                )
              )
            )
          ),

          // Right Column: Concise Philosophy & 6 Compact Feature Cards (7 cols)
          h(
            "div",
            { className: "lg:col-span-7 space-y-5" },
            h(
              "div",
              { className: "space-y-2.5" },
              h(
                "h2",
                {
                  className:
                    "font-serif text-3xl sm:text-4xl font-bold text-[#10265C] tracking-wide leading-tight"
                },
                "The Art of Pure Vegetarian Dining"
              ),
              h(
                "p",
                { className: "text-[#091735]/80 text-base sm:text-lg leading-relaxed font-normal" },
                "Exceptional vegetarian cuisine, elegant ambience and warm hospitality."
              )
            ),

            // 6 Compact Feature Cards (Icons & Headings Only)
            h(
              "div",
              { className: "pt-1 grid grid-cols-2 gap-2.5 sm:gap-3.5" },
              ABOUT_FEATURES.map((feat) =>
                h(
                  "div",
                  {
                    key: feat.title,
                    className:
                      "flex items-center gap-2.5 sm:gap-3.5 px-3 py-2.5 sm:px-4 sm:py-3 rounded-sm bg-white border border-[#D4AF37]/40 shadow-sm hover:shadow-md hover:border-[#D4AF37] transition-all duration-300"
                  },
                  h(FeatureGoldIcon, { type: feat.icon }),
                  h(
                    "h3",
                    { className: "font-serif text-xs sm:text-base font-bold text-[#10265C] leading-snug" },
                    feat.title
                  )
                )
              )
            ),

            !isFullPage &&
              h(
                "div",
                { className: "pt-2 flex flex-wrap items-center gap-3" },
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => onNavigate("about"),
                    className:
                      "px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] bg-[#10265C] text-[#D4AF37] border border-[#D4AF37] rounded-sm hover:bg-[#091735] transition-all"
                  },
                  "Discover More About Kuubera →"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => onNavigate("menu"),
                    className:
                      "px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1726] border border-[#8B1726]/40 rounded-sm hover:bg-[#8B1726] hover:text-[#FFF9EF] transition-all"
                  },
                  "View Our Menu"
                )
              )
          )
        ),

        isFullPage &&
          h(
            "div",
            {
              className:
                "mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#D4AF37]/30 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
            },
            ABOUT_HIGHLIGHT_CARDS.map((card) =>
              h(
                "div",
                {
                  key: card.title,
                  className:
                    "bg-[#10265C] text-[#FFF9EF] px-5 py-5 sm:px-6 sm:py-6 rounded-sm border border-[#D4AF37]/60 shadow-lg"
                },
                h("h3", { className: "font-serif text-xl sm:text-2xl font-bold text-[#D4AF37] mb-1.5" }, card.title),
                h("p", { className: "text-sm text-[#FFF9EF]/90 leading-relaxed" }, card.desc)
              )
            )
          )
      )
    );
  }

  // 10. SPECIAL EXPERIENCE SECTION (Deep Crimson-Red Background & Gold Typography)
  function SpecialExperienceSection({ config, onOpenReservation, onExploreMenu }) {
    const specialImg = config.brandImages && config.brandImages.specialExperiencePhoto;

    return h(
      "section",
      {
        className:
          "relative bg-[#8B1726] text-[#FFF9EF] py-12 sm:py-16 overflow-hidden border-y-2 border-[#D4AF37]"
      },
      h(
        "div",
        {
          className:
            "absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.14)_0%,_rgba(139,23,38,0.96)_70%,_rgba(88,11,20,1)_100%)] pointer-events-none"
        }
      ),

      h(
        "div",
        { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" },
          // Left Column: Crimson & Gold Royal Typography (7 cols)
          h(
            "div",
            { className: "lg:col-span-7 space-y-4 text-center lg:text-left" },
            h(
              "h2",
              {
                className:
                  "font-serif text-3xl sm:text-4xl font-bold uppercase tracking-wide leading-tight gold-metallic-text"
              },
              "GOOD FOOD. GREAT COMPANY. UNFORGETTABLE MOMENTS."
            ),
            h(
              "p",
              {
                className:
                  "text-base sm:text-lg text-[#FFF9EF]/95 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light"
              },
              "From everyday cravings to memorable family gatherings, Kuubera is where good food and togetherness come naturally."
            ),
            h(
              "div",
              {
                className:
                  "pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
              },
              h(
                "button",
                {
                  type: "button",
                  onClick: onOpenReservation,
                  className:
                    "w-full sm:w-auto px-7 py-3 text-xs font-bold uppercase tracking-[0.22em] bg-[#D4AF37] text-[#091735] rounded-sm shadow-lg hover:bg-[#E8D7A5] transition-all"
                },
                "PLAN A FAMILY VISIT"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: onExploreMenu,
                  className:
                    "w-full sm:w-auto px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] bg-transparent text-[#FFF9EF] border border-[#D4AF37] rounded-sm hover:bg-[#091735]/50 transition-all"
                },
                "BROWSE MENU"
              )
            )
          ),

          // Right Column: Kuubera Exterior Photograph Showcase (5 cols)
          h(
            "div",
            { className: "lg:col-span-5" },
            h(
              "div",
              {
                className:
                  "p-2 bg-[#091735]/80 border-2 border-[#D4AF37] shadow-[0_15px_40px_rgba(0,0,0,0.45)] rounded-sm group"
              },
              h(KuuberaPhotoSlot, {
                imageUrl: (specialImg && specialImg.imageUrl) || "./assets/images/kuubera-exterior-sunset.webp",
                title: (specialImg && specialImg.title) || "Kuubera Pure Veg Exterior",
                recommendedPath: (specialImg && specialImg.recommendedPath) || "assets/images/kuubera-exterior-sunset.webp",
                className: "w-full h-56 sm:h-64"
              })
            )
          )
        )
      )
    );
  }

  window.KuuberaHeroAbout = {
    HeroSection,
    AboutSection,
    SpecialExperienceSection
  };
})();
