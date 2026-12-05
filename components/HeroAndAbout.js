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
    {
      title: "Pure Vegetarian Dining",
      desc: "100% pure vegetarian kitchen with dedicated Jain food preparation available on request.",
      icon: "leaf"
    },
    {
      title: "Diverse Multi-Cuisine Menu",
      desc: "From crisp South Indian dosas to rich Punjabi curries, Indo-Chinese starters, and Mumbai street eats.",
      icon: "cloche"
    },
    {
      title: "Family-Friendly Atmosphere",
      desc: "Spacious, neat, and welcoming seating designed for families, children, elders, and group travellers.",
      icon: "family"
    },
    {
      title: "Freshly Prepared Food",
      desc: "Cooked fresh to order in a clean kitchen with a visible food preparation area praised by guests.",
      icon: "flame"
    },
    {
      title: "Comfortable Dining",
      desc: "Thoughtfully designed interiors with scenic surroundings near Khed Shivapur on the Pune–Satara highway.",
      icon: "palace"
    },
    {
      title: "Warm Hospitality",
      desc: "Courteous, well-mannered, and attentive staff committed to making every meal memorable.",
      icon: "heartHands"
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
      { viewBox: "0 0 24 24", fill: "none", className: "w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37] group-hover:scale-110 transition-transform duration-300", "aria-hidden": "true" },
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

  // Curated Full-Screen Ambience & Exterior Carousel Slides (100% Authentic Kuubera Photographs)
  const HERO_AMBIENCE_SLIDES = [
    {
      src: "./assets/images/kuubera-hero-interior.webp",
      label: "Grand Dining Hall",
      position: "center center",
      alt: "Kuubera Pure Veg spacious main dining hall interior overlooking greenery at Varve Budruk, Pune"
    },
    {
      src: "./assets/images/kuubera-lawns.webp",
      label: "Kuubera Lawns",
      position: "center center",
      alt: "Kuubera Lawns open-air twilight outdoor seating courtyard with illuminated KUUBERA waterfall wall"
    },
    {
      src: "./assets/images/kuubera-exterior-sunset.webp",
      label: "Sunset Exterior",
      position: "center 55%",
      alt: "Kuubera Pure Veg restaurant exterior facade and parking forecourt at golden sunset"
    },
    {
      src: "./assets/images/kuubera-window-dining.webp",
      label: "Scenic Window Dining",
      position: "center 48%",
      alt: "Window-side family dining seating overlooking lush trees at Kuubera Pure Veg"
    },
    {
      src: "./assets/images/kuubera-brick-signage.webp",
      label: "Terracotta Entrance",
      position: "center 45%",
      alt: "Signature terracotta brick signage wall welcoming guests at Kuubera Pure Veg"
    }
  ];

  // 3. HOMEPAGE — FULL-SCREEN AMBIENCE CAROUSEL, PROMINENT KUUBERA WORDMARK & 6 BOLD NAV CARDS
  function HeroSection({ config, onNavigate, onExploreKuubera, onExploreMenu }) {
    const [activeSlide, setActiveSlide] = React.useState(0);
    const [isPaused, setIsPaused] = React.useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

    const slides = React.useMemo(() => {
      const customHero =
        config && config.brandImages && config.brandImages.heroBackground && config.brandImages.heroBackground.imageUrl;
      if (customHero && !HERO_AMBIENCE_SLIDES.some((s) => s.src === customHero)) {
        return [
          { src: customHero, label: "Main Ambience", position: "center center", alt: "Kuubera Pure Veg Restaurant Ambience" },
          ...HERO_AMBIENCE_SLIDES
        ];
      }
      return HERO_AMBIENCE_SLIDES;
    }, [config]);

    // Respect prefers-reduced-motion accessibility preference
    React.useEffect(() => {
      if (typeof window === "undefined" || !window.matchMedia) return;
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const update = () => setPrefersReducedMotion(Boolean(mq.matches));
      update();
      if (mq.addEventListener) mq.addEventListener("change", update);
      return () => {
        if (mq.removeEventListener) mq.removeEventListener("change", update);
      };
    }, []);

    // Automatic crossfade every 5.5 seconds (pauses on reduced motion or manual pause)
    React.useEffect(() => {
      if (isPaused || prefersReducedMotion || slides.length <= 1) return;
      const timer = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      }, 5500);
      return () => clearInterval(timer);
    }, [isPaused, prefersReducedMotion, slides.length]);

    const goPrev = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
    const goNext = () => setActiveSlide((prev) => (prev + 1) % slides.length);

    return h(
      "section",
      {
        "aria-roledescription": "carousel",
        "aria-label": "Kuubera Pure Veg Restaurant Ambience & Exterior Showcase",
        className:
          "relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#091735] text-[#FFF9EF] pt-20 sm:pt-24 pb-5 sm:pb-7 px-4 sm:px-6 lg:px-10"
      },
      // Full-Screen Smooth Crossfade & Subtle Zoom Background Carousel
      h(
        "div",
        { className: "absolute inset-0 w-full h-full overflow-hidden pointer-events-none" },
        slides.map((slide, idx) => {
          const isCurrent = idx === activeSlide;
          return h("div", {
            key: slide.src,
            role: "img",
            "aria-label": slide.alt,
            "aria-hidden": !isCurrent,
            style: {
              backgroundImage: `url('${slide.src}')`,
              backgroundSize: "cover",
              backgroundPosition: slide.position || "center center",
              opacity: isCurrent ? 1 : 0,
              transform: isCurrent && !prefersReducedMotion ? "scale(1.06)" : "scale(1.0)",
              transition: prefersReducedMotion
                ? "opacity 0.25s ease"
                : "opacity 1200ms cubic-bezier(0.22, 1, 0.36, 1), transform 6200ms ease-out"
            },
            className: "absolute inset-0 w-full h-full will-change-[opacity,transform]"
          });
        })
      ),

      // Balanced Dark Navy Overlay — Keeps Actual Ambience Clearly Visible While Ensuring Crisp Contrast
      h("div", {
        className:
          "absolute inset-0 bg-gradient-to-b from-[#091735]/62 via-[#091735]/34 to-[#091735]/86 pointer-events-none"
      }),
      // Subtle radial cushion strictly behind center text for effortless readability on bright skies/windows
      h("div", {
        className:
          "absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(9,23,53,0.48)_0%,_rgba(9,23,53,0.08)_62%,_rgba(9,23,53,0.32)_100%)] pointer-events-none"
      }),

      // Subtle Gold Architectural Frame
      h("div", {
        className:
          "hidden md:block absolute inset-x-5 top-20 bottom-5 border border-[#D4AF37]/25 pointer-events-none z-10",
        "aria-hidden": "true"
      }),

      // Top Subtle Location & Kuubera Lawns Bar
      h(
        "div",
        { className: "relative z-20 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E8D7A5]" },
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

      // Centered Focal Hierarchy:
      // 1. KUUBERA (Largest & Boldest)
      // 2. AN EXPERIENCE BEYOND ORDINARY (Noticeably smaller, elegant & prominent)
      // 3. "Where Every Meal Becomes a Royal Experience." (Refined italic serif)
      // 4. Explore Buttons
      h(
        "div",
        { className: "relative z-20 max-w-5xl mx-auto text-center my-auto py-5 sm:py-7 animate-heroEntrance" },
        // 1. MAIN FOCAL BRAND WORDMARK: KUUBERA
        h(
          "h1",
          {
            className:
              "font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] font-bold uppercase tracking-[0.18em] leading-none kuubera-hero-wordmark pl-[0.18em]"
          },
          "KUUBERA"
        ),

        h(GoldOrnamentDivider, { className: "my-4 sm:my-5" }),

        // 2. SMALLER ELEGANT SUBHEADING
        h(
          "h2",
          {
            className:
              "font-serif text-lg sm:text-2xl md:text-[1.75rem] font-semibold uppercase tracking-[0.22em] text-[#FFF9EF] drop-shadow-[0_3px_14px_rgba(9,23,53,0.95)]"
          },
          "AN EXPERIENCE BEYOND ORDINARY"
        ),

        // 3. SUPPORTING ITALIC SERIF TAGLINE
        h(
          "p",
          {
            className:
              "font-display italic text-lg sm:text-xl md:text-2xl text-[#E8D7A5] font-medium tracking-wide mt-3 mb-7 sm:mb-8 drop-shadow-[0_2px_12px_rgba(9,23,53,0.95)]"
          },
          "\"Where Every Meal Becomes a Royal Experience.\""
        ),

        // 4. TWO PRIMARY ACTION BUTTONS
        h(
          "div",
          { className: "flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5" },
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
                "w-full sm:w-auto min-w-[220px] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase bg-[#10265C]/90 text-[#FFF9EF] border border-[#D4AF37] rounded-sm backdrop-blur-sm shadow-lg hover:bg-[#D4AF37] hover:text-[#091735] hover:-translate-y-0.5 transition-all duration-300"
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
                "w-full sm:w-auto min-w-[220px] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase bg-[#8B1726] text-[#FFF9EF] border border-[#D4AF37] rounded-sm shadow-[0_8px_24px_rgba(139,23,38,0.55)] hover:bg-[#a31c2d] hover:-translate-y-0.5 transition-all duration-300"
            },
            "EXPLORE OUR MENU"
          )
        )
      ),

      // Bottom Block: Subtle Gold Carousel Indicators + 6 Enlarged, Bold Navigation Cards
      h(
        "div",
        { className: "relative z-20 max-w-7xl mx-auto w-full space-y-3.5" },
        // Small, Elegant Gold Carousel Navigation Indicators & Accessibility Pause Control
        h(
          "div",
          {
            onMouseEnter: () => setIsPaused(true),
            onMouseLeave: () => setIsPaused(false),
            className: "flex items-center justify-center gap-3"
          },
          h(
            "div",
            {
              className:
                "inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#091735]/72 backdrop-blur-md border border-[#D4AF37]/40 shadow-md"
            },
            h(
              "button",
              {
                type: "button",
                onClick: goPrev,
                "aria-label": "Previous restaurant photograph",
                className: "w-5 h-5 flex items-center justify-center text-[#E8D7A5] hover:text-[#D4AF37] text-sm leading-none transition-colors"
              },
              "‹"
            ),
            h(
              "div",
              { className: "flex items-center gap-1.5" },
              slides.map((slide, idx) => {
                const isCurrent = idx === activeSlide;
                return h("button", {
                  key: slide.src,
                  type: "button",
                  onClick: () => setActiveSlide(idx),
                  "aria-label": `Show ${slide.label}`,
                  "aria-current": isCurrent ? "true" : "false",
                  className: `h-1.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-6 bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.75)]"
                      : "w-1.5 bg-[#E8D7A5]/45 hover:bg-[#E8D7A5]/85"
                  }`
                });
              })
            ),
            h(
              "button",
              {
                type: "button",
                onClick: goNext,
                "aria-label": "Next restaurant photograph",
                className: "w-5 h-5 flex items-center justify-center text-[#E8D7A5] hover:text-[#D4AF37] text-sm leading-none transition-colors"
              },
              "›"
            ),
            h("span", { className: "hidden sm:inline text-[#D4AF37]/35 text-xs" }, "|"),
            h(
              "span",
              { className: "hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-[#E8D7A5]/90 font-medium min-w-[115px] text-center" },
              slides[activeSlide] ? slides[activeSlide].label : ""
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => setIsPaused((p) => !p),
                "aria-label": isPaused ? "Resume ambience slideshow" : "Pause ambience slideshow",
                title: isPaused ? "Resume slideshow" : "Pause slideshow",
                className: "text-[10px] text-[#D4AF37] hover:text-[#FFF9EF] px-1 transition-colors"
              },
              isPaused ? "▶" : "❚❚"
            )
          )
        ),

        // 5. SIX PROMINENT, ENLARGED, BOLD NAVIGATION CARDS
        h(
          "div",
          {
            className:
              "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5"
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
                  "group flex flex-col items-center justify-center text-center px-3.5 py-4 sm:py-5 rounded-sm bg-[#091735]/84 hover:bg-[#10265C]/95 backdrop-blur-md border border-[#D4AF37]/55 hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_24px_rgba(9,23,53,0.6)]"
              },
              h(NavCardIcon, { type: card.icon }),
              h(
                "span",
                {
                  className:
                    "mt-2.5 font-serif text-sm sm:text-base md:text-[17px] font-bold uppercase tracking-[0.14em] text-[#FFF9EF] group-hover:text-[#D4AF37] transition-colors leading-snug"
                },
                card.label
              ),
              h(
                "span",
                { className: "text-[11px] sm:text-xs font-medium text-[#E8D7A5]/90 mt-1 leading-tight" },
                card.sub
              )
            )
          )
        )
      )
    );
  }

  // 4. ABOUT KUUBERA SECTION (Editorial Layout + 6 Gold Pillars)
  function AboutSection({ config, isFullPage = false, onNavigate }) {
    const aboutImg = config.brandImages && config.brandImages.aboutSectionPhoto;

    return h(
      "section",
      {
        id: "about-section",
        className: "bg-[#FFF9EF] text-[#091735] py-20 md:py-28 relative overflow-hidden"
      },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center" },
          // Left Column: Live Video or Framed Photograph Showcase (5 cols)
          h(
            "div",
            { className: "lg:col-span-5 relative group" },
            h("div", {
              className:
                "absolute -inset-3 border-2 border-[#D4AF37]/50 translate-x-3 translate-y-3 pointer-events-none hidden sm:block"
            }),
            h(
              "div",
              { className: "relative shadow-2xl border border-[#D4AF37] bg-[#091735]" },
              h(KuuberaPhotoSlot, {
                imageUrl: (aboutImg && aboutImg.imageUrl) || "./assets/images/kuubera-window-dining.webp",
                title: (aboutImg && aboutImg.title) || "Kuubera Pure Veg Dining Ambience",
                recommendedPath: (aboutImg && aboutImg.recommendedPath) || "assets/images/kuubera-window-dining.webp",
                categoryBadge: "ABOUT KUUBERA",
                className: "w-full h-[380px] sm:h-[440px]"
              }),
              // Royal Corner Caption Plaque
              h(
                "div",
                {
                  className:
                    "bg-[#10265C] text-[#FFF9EF] px-5 py-4 border-t border-[#D4AF37] flex items-center justify-between"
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
                    "Near Khed Shivapur Toll Plaza, Pune"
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

          // Right Column: Editorial Story & 6 Gold Feature Cards (7 cols)
          h(
            "div",
            { className: "lg:col-span-7 space-y-6" },
            h(
              "div",
              { className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#8B1726]" },
              h("span", { className: "h-[1px] w-8 bg-[#8B1726]" }),
              "OUR HOSPITALITY PHILOSOPHY"
            ),

            h(
              "h2",
              {
                className:
                  "font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#10265C] tracking-wide leading-tight"
              },
              "THE ART OF PURE VEGETARIAN DINING"
            ),

            h(
              "div",
              { className: "space-y-4 text-[#091735]/85 text-base sm:text-lg leading-relaxed font-normal" },
              h(
                "p",
                null,
                "At Kuubera, we believe that great food brings people together. Every visit is an opportunity to enjoy delicious vegetarian cuisine, warm hospitality and memorable moments with family and friends."
              ),
              h(
                "p",
                null,
                "Whether you're stopping by for breakfast, enjoying a relaxed lunch or sharing dinner with your loved ones, Kuubera welcomes you with an experience worth remembering."
              )
            ),

            // 6 Highlighted Features with Elegant Gold Icons
            h(
              "div",
              { className: "pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4" },
              ABOUT_FEATURES.map((feat) =>
                h(
                  "div",
                  {
                    key: feat.title,
                    className:
                      "flex items-start gap-3.5 p-4 rounded-sm bg-white border border-[#D4AF37]/35 shadow-sm hover:shadow-md hover:border-[#D4AF37] transition-all duration-300"
                  },
                  h(FeatureGoldIcon, { type: feat.icon }),
                  h(
                    "div",
                    null,
                    h(
                      "h3",
                      { className: "font-serif text-base font-bold text-[#10265C]" },
                      feat.title
                    ),
                    h(
                      "p",
                      { className: "text-xs text-[#091735]/75 mt-1 leading-relaxed" },
                      feat.desc
                    )
                  )
                )
              )
            ),

            !isFullPage &&
              h(
                "div",
                { className: "pt-4 flex flex-wrap items-center gap-4" },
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
                "mt-20 pt-16 border-t border-[#D4AF37]/30 grid grid-cols-1 md:grid-cols-3 gap-8"
            },
            h(
              "div",
              { className: "bg-[#10265C] text-[#FFF9EF] p-8 rounded-sm border border-[#D4AF37]/60 shadow-xl" },
              h("p", { className: "text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-2" }, "01 • Hygiene & Transparency"),
              h("h3", { className: "font-serif text-2xl font-bold text-[#FFF9EF] mb-3" }, "Spotless Kitchen & Dining"),
              h(
                "p",
                { className: "text-sm text-[#E8D7A5]/90 leading-relaxed" },
                "Guests consistently highlight our neat, spacious dining hall, clean washrooms, and visible food preparation area that inspires complete confidence in our hygiene standards."
              )
            ),
            h(
              "div",
              { className: "bg-[#10265C] text-[#FFF9EF] p-8 rounded-sm border border-[#D4AF37]/60 shadow-xl" },
              h("p", { className: "text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-2" }, "02 • Custom Dietary Care"),
              h("h3", { className: "font-serif text-2xl font-bold text-[#FFF9EF] mb-3" }, "Authentic Jain Options"),
              h(
                "p",
                { className: "text-sm text-[#E8D7A5]/90 leading-relaxed" },
                "Whether you crave Jain Pav Bhaji, Jain Sabji-Roti meals, or South Indian delicacies, our kitchen thoughtfully prepares no-onion, no-garlic dishes with generous portions for families."
              )
            ),
            h(
              "div",
              { className: "bg-[#10265C] text-[#FFF9EF] p-8 rounded-sm border border-[#D4AF37]/60 shadow-xl" },
              h("p", { className: "text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-2" }, "03 • Ideal Highway Landmark"),
              h("h3", { className: "font-serif text-2xl font-bold text-[#FFF9EF] mb-3" }, "Near Khed Shivapur"),
              h(
                "p",
                { className: "text-sm text-[#E8D7A5]/90 leading-relaxed" },
                "Conveniently situated at Gat No. 91, Varve Budruk, Kuubera is a cherished stop for families travelling along the Pune–Satara highway or visiting Ketkawale Balaji Temple and Trimandir."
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
          "relative bg-[#8B1726] text-[#FFF9EF] py-20 md:py-24 overflow-hidden border-y-2 border-[#D4AF37]"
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
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" },
          // Left Column: Crimson & Gold Royal Typography (7 cols)
          h(
            "div",
            { className: "lg:col-span-7 space-y-6 text-center lg:text-left" },
            h(
              "span",
              {
                className:
                  "inline-block px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] bg-[#091735]/40 text-[#E8D7A5] border border-[#D4AF37]/60 rounded-sm"
              },
              "THE KUUBERA DINING EXPERIENCE"
            ),
            h(
              "h2",
              {
                className:
                  "font-serif text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide leading-tight gold-metallic-text"
              },
              "GOOD FOOD. GREAT COMPANY. UNFORGETTABLE MOMENTS."
            ),
            h(
              "p",
              {
                className:
                  "text-base sm:text-lg md:text-xl text-[#FFF9EF]/95 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light"
              },
              "From everyday cravings to memorable family gatherings, Kuubera is where good food and togetherness come naturally."
            ),
            h(
              "div",
              {
                className:
                  "pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              },
              h(
                "button",
                {
                  type: "button",
                  onClick: onOpenReservation,
                  className:
                    "w-full sm:w-auto px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] bg-[#D4AF37] text-[#091735] rounded-sm shadow-lg hover:bg-[#E8D7A5] transition-all"
                },
                "PLAN A FAMILY VISIT"
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: onExploreMenu,
                  className:
                    "w-full sm:w-auto px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] bg-transparent text-[#FFF9EF] border border-[#D4AF37] rounded-sm hover:bg-[#091735]/50 transition-all"
                },
                "BROWSE MENU"
              )
            )
          ),

          // Right Column: Live Kuubera Video / Photo Showcase (5 cols)
          h(
            "div",
            { className: "lg:col-span-5" },
            h(
              "div",
              {
                className:
                  "p-2.5 bg-[#091735]/80 border-2 border-[#D4AF37] shadow-[0_15px_40px_rgba(0,0,0,0.45)] rounded-sm group"
              },
              h(KuuberaPhotoSlot, {
                imageUrl: (specialImg && specialImg.imageUrl) || "./assets/images/kuubera-exterior-sunset.webp",
                title: (specialImg && specialImg.title) || "Kuubera Pure Veg Exterior",
                recommendedPath: (specialImg && specialImg.recommendedPath) || "assets/images/kuubera-exterior-sunset.webp",
                categoryBadge: "TOGETHERNESS",
                className: "w-full h-72 sm:h-80"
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
