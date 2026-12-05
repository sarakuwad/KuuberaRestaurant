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

  // Minimalist Gold Outline Icons for the 6 Homepage Quick-Navigation Cards
  function NavCardIcon({ type }) {
    const paths = {
      story: [
        h("path", { key: 1, d: "M4 19.5A2.5 2.5 0 016.5 17H20", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
        h("path", { key: 2, d: "M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z", stroke: "currentColor", strokeWidth: "1.6" })
      ],
      menu: [
        h("path", { key: 1, d: "M4 17h16M6 17c0-4 2.7-7 6-7s6 3 6 7M12 10V8M3 20h18", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
      ],
      gallery: [
        h("rect", { key: 1, x: "3", y: "5", width: "18", height: "14", rx: "2", stroke: "currentColor", strokeWidth: "1.6" }),
        h("circle", { key: 2, cx: "8.5", cy: "10.5", r: "1.5", stroke: "currentColor", strokeWidth: "1.5" }),
        h("path", { key: 3, d: "M21 15l-5-5L5 19", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" })
      ],
      reviews: [
        h("path", { key: 1, d: "M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3z", stroke: "currentColor", strokeWidth: "1.6", strokeLinejoin: "round" })
      ],
      contact: [
        h("path", { key: 1, d: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1113 0c0 5.4-6.5 11-6.5 11z", stroke: "currentColor", strokeWidth: "1.6" }),
        h("circle", { key: 2, cx: "12", cy: "10", r: "2.2", stroke: "currentColor", strokeWidth: "1.6" })
      ],
      book: [
        h("rect", { key: 1, x: "3", y: "5", width: "18", height: "16", rx: "2", stroke: "currentColor", strokeWidth: "1.6" }),
        h("path", { key: 2, d: "M16 3v4M8 3v4M3 10h18", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
      ]
    };

    return h(
      "svg",
      { viewBox: "0 0 24 24", fill: "none", className: "w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform duration-300", "aria-hidden": "true" },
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

  // 3. HOMEPAGE — COMPACT FULL-SCREEN ACTUAL RESTAURANT AMBIENCE HERO
  function HeroSection({ config, onNavigate, onExploreKuubera, onExploreMenu }) {
    const heroPhoto =
      (config.brandImages && config.brandImages.heroBackground && config.brandImages.heroBackground.imageUrl) ||
      "./assets/images/kuubera-hero-interior.webp";

    return h(
      "section",
      {
        className:
          "relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#091735] text-[#FFF9EF] pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-10"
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

      // Subtle Dark Navy Vignette Overlay — Keeps the Actual Ambience Visually Prominent While Ensuring Crisp Readability
      h("div", {
        className:
          "absolute inset-0 bg-gradient-to-b from-[#091735]/70 via-[#091735]/38 to-[#091735]/90 pointer-events-none"
      }),

      // Subtle Gold Architectural Corner Framing
      h(
        "div",
        {
          className:
            "hidden md:block absolute inset-x-6 top-20 bottom-6 border border-[#D4AF37]/25 pointer-events-none z-10",
          "aria-hidden": "true"
        }
      ),

      // Top Subtle Location & Lawns Cue Bar
      h(
        "div",
        { className: "relative z-20 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E8D7A5]/90" },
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

      // Centered Hero Focal Typography & Primary CTAs
      h(
        "div",
        { className: "relative z-20 max-w-4xl mx-auto text-center my-auto py-8 sm:py-10 animate-heroEntrance" },
        // Brand Eyebrow: KUUBERA
        h(
          "p",
          {
            className:
              "font-serif text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.42em] text-[#D4AF37] mb-3 drop-shadow-[0_2px_10px_rgba(9,23,53,0.9)]"
          },
          "KUUBERA"
        ),

        // Main Heading
        h(
          "h1",
          {
            className:
              "font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-[0.07em] leading-[1.1] text-[#FFF9EF] drop-shadow-[0_4px_24px_rgba(9,23,53,0.95)]"
          },
          "AN EXPERIENCE BEYOND ORDINARY"
        ),

        h(GoldOrnamentDivider, { className: "my-4 sm:my-5" }),

        // Tagline
        h(
          "p",
          {
            className:
              "font-display italic text-xl sm:text-2xl md:text-3xl text-[#E8D7A5] font-medium tracking-wide mb-7 sm:mb-8 drop-shadow-[0_2px_12px_rgba(9,23,53,0.95)]"
          },
          "\"Where Every Meal Becomes a Royal Experience.\""
        ),

        // Two Primary Action Buttons: EXPLORE KUUBERA & EXPLORE OUR MENU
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

      // Bottom 6 Elegant Clickable Navigation Cards Overlaid Cleanly Without Cluttering Ambience
      h(
        "div",
        { className: "relative z-20 max-w-6xl mx-auto w-full pt-4" },
        h(
          "div",
          {
            className:
              "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3"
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
                  "group flex flex-col items-center justify-center text-center px-3 py-3.5 sm:py-4 rounded-sm bg-[#091735]/78 hover:bg-[#10265C]/95 backdrop-blur-md border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-1 shadow-lg"
              },
              h(NavCardIcon, { type: card.icon }),
              h(
                "span",
                {
                  className:
                    "mt-2 font-serif text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#FFF9EF] group-hover:text-[#D4AF37] transition-colors"
                },
                card.label
              ),
              h(
                "span",
                { className: "text-[10px] text-[#E8D7A5]/75 mt-0.5 hidden sm:block" },
                card.sub
              )
            )
          )
        )
      )
    );
  }

  // OPENING PAGE INTERACTIVE 24-VIDEO CAROUSEL ("EXPERIENCE KUUBERA IN MOTION")
  function VideoReelsCarouselSection({ videos = [], config }) {
    const [activeIdx, setActiveIdx] = React.useState(0);
    const [isMuted, setIsMuted] = React.useState(true);
    const trackRef = React.useRef(null);
    const cardRefs = React.useRef([]);

    if (!videos || videos.length === 0) return null;

    const selectVideo = (idx) => {
      const normalized = (idx + videos.length) % videos.length;
      setActiveIdx(normalized);
      const targetEl = cardRefs.current[normalized];
      if (targetEl && trackRef.current) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    };

    const scrollTrack = (dir) => {
      if (!trackRef.current) return;
      trackRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    };

    return h(
      "section",
      {
        id: "video-carousel-section",
        className:
          "bg-[#091735] text-[#FFF9EF] py-16 md:py-24 border-y-2 border-[#D4AF37]/60 relative overflow-hidden"
      },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        // Header + Carousel Controls
        h(
          "div",
          { className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10" },
          h(
            "div",
            null,
            h(
              "div",
              {
                className:
                  "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37] mb-2"
              },
              h("span", { className: "w-2 h-2 rounded-full bg-[#8B1726] border border-[#D4AF37]" }),
              `LIVE FROM ${config.links.instagramHandle} • ${videos.length} OFFICIAL VIDEOS`
            ),
            h(
              "h2",
              {
                className:
                  "font-serif text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide gold-metallic-text"
              },
              "EXPERIENCE KUUBERA IN MOTION"
            ),
            h(
              "p",
              { className: "mt-2 text-sm sm:text-base text-[#E8D7A5]/85 max-w-2xl" },
              "Swipe through our restaurant ambience, sizzling delicacies, fresh kitchen preparation, and family dining moments."
            )
          ),

          // Sound Toggle & Prev/Next Carousel Controls
          h(
            "div",
            { className: "flex items-center gap-3 self-start md:self-end flex-wrap" },
            h(
              "button",
              {
                type: "button",
                onClick: () => setIsMuted(!isMuted),
                className:
                  "px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm bg-[#8B1726] text-[#FFF9EF] border border-[#D4AF37] hover:bg-[#a31c2d] transition-all"
              },
              isMuted ? "Unmute Audio 🔇" : "Audio On 🔊"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  selectVideo(activeIdx - 1);
                  scrollTrack(-1);
                },
                "aria-label": "Previous Video",
                className:
                  "w-11 h-11 rounded-sm bg-[#10265C] border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#091735] transition-all font-bold"
              },
              "←"
            ),
            h(
              "span",
              { className: "text-xs font-mono text-[#E8D7A5] px-1" },
              `${activeIdx + 1} / ${videos.length}`
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  selectVideo(activeIdx + 1);
                  scrollTrack(1);
                },
                "aria-label": "Next Video",
                className:
                  "w-11 h-11 rounded-sm bg-[#10265C] border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#091735] transition-all font-bold"
              },
              "→"
            )
          )
        ),

        // Horizontal 24-Video Reel Carousel Track
        h(
          "div",
          {
            ref: trackRef,
            className:
              "flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory hide-scrollbar scroll-smooth"
          },
          videos.map((vid, idx) => {
            const isActive = idx === activeIdx;
            return h(
              "div",
              {
                key: vid.id,
                ref: (el) => {
                  cardRefs.current[idx] = el;
                },
                onClick: () => setActiveIdx(idx),
                className: `snap-center shrink-0 w-[260px] sm:w-[290px] md:w-[310px] rounded-sm overflow-hidden bg-[#10265C] transition-all duration-300 cursor-pointer flex flex-col ${
                  isActive
                    ? "border-2 border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.4)] scale-[1.01]"
                    : "border border-[#D4AF37]/35 opacity-85 hover:opacity-100 hover:border-[#D4AF37]/80"
                }`
              },
              // Video Viewport (9:16 Vertical Reel Aspect Ratio)
              h(
                "div",
                { className: "relative w-full h-[420px] sm:h-[460px] bg-[#060f24] overflow-hidden" },
                isActive
                  ? h("video", {
                      key: vid.file + "-active",
                      src: vid.file,
                      autoPlay: true,
                      muted: isMuted,
                      controls: true,
                      playsInline: true,
                      onEnded: () => selectVideo(idx + 1),
                      className: "w-full h-full object-cover"
                    })
                  : h("video", {
                      key: vid.file + "-preview",
                      src: `${vid.file}#t=0.5`,
                      preload: "metadata",
                      muted: true,
                      playsInline: true,
                      className: "w-full h-full object-cover pointer-events-none"
                    }),

                // Top Tag Badge
                h(
                  "div",
                  {
                    className:
                      "absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none"
                  },
                  h(
                    "span",
                    {
                      className:
                        "px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-[#091735]/90 text-[#D4AF37] border border-[#D4AF37]/50 rounded-sm"
                    },
                    vid.tag || `Reel #${idx + 1}`
                  ),
                  h(
                    "span",
                    {
                      className:
                        "px-2 py-0.5 text-[10px] font-mono bg-[#091735]/85 text-[#E8D7A5] rounded-sm"
                    },
                    `#${String(idx + 1).padStart(2, "0")}`
                  )
                ),

                // Center Play Button Overlay on Inactive Cards
                !isActive &&
                  h(
                    "div",
                    {
                      className:
                        "absolute inset-0 bg-[#091735]/35 hover:bg-[#091735]/15 transition-colors flex items-center justify-center"
                    },
                    h(
                      "div",
                      {
                        className:
                          "w-14 h-14 rounded-full bg-[#8B1726]/95 border-2 border-[#D4AF37] text-[#FFF9EF] flex items-center justify-center shadow-xl text-lg pl-1"
                      },
                      "▶"
                    )
                  )
              ),

              // Card Footer Caption
              h(
                "div",
                {
                  className:
                    "p-3.5 bg-[#10265C] border-t border-[#D4AF37]/30 flex items-center justify-between gap-2"
                },
                h(
                  "p",
                  { className: "font-serif text-sm font-bold text-[#FFF9EF] truncate" },
                  vid.title
                ),
                h(
                  "span",
                  {
                    className: `text-[10px] font-bold uppercase tracking-wider shrink-0 px-2 py-0.5 rounded-sm ${
                      isActive
                        ? "bg-[#D4AF37] text-[#091735]"
                        : "bg-[#091735] text-[#D4AF37] border border-[#D4AF37]/40"
                    }`
                  },
                  isActive ? "Playing" : "Watch"
                )
              )
            );
          })
        ),

        // Quick Reel Selector Pills (1 to 24)
        h(
          "div",
          { className: "mt-4 flex items-center justify-center gap-1.5 flex-wrap" },
          videos.map((v, idx) =>
            h(
              "button",
              {
                key: v.id,
                type: "button",
                onClick: () => selectVideo(idx),
                className: `w-7 h-7 text-[10px] font-bold rounded-sm border transition-all ${
                  idx === activeIdx
                    ? "bg-[#D4AF37] text-[#091735] border-[#D4AF37] scale-110"
                    : "bg-[#10265C] text-[#E8D7A5] border-[#D4AF37]/30 hover:border-[#D4AF37]"
                }`
              },
              idx + 1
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
              aboutImg && aboutImg.imageUrl
                ? h(KuuberaPhotoSlot, {
                    imageUrl: aboutImg.imageUrl,
                    title: aboutImg.title,
                    recommendedPath: aboutImg.recommendedPath,
                    categoryBadge: "ABOUT KUUBERA",
                    className: "w-full h-[380px] sm:h-[440px]"
                  })
                : h("video", {
                    src: "./assets/videos/21f800b8002646eabbe9aac305221ce7.mp4",
                    autoPlay: true,
                    loop: true,
                    muted: true,
                    playsInline: true,
                    className: "w-full h-[380px] sm:h-[440px] object-cover"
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
              specialImg && specialImg.imageUrl
                ? h(KuuberaPhotoSlot, {
                    imageUrl: specialImg.imageUrl,
                    title: specialImg.title,
                    recommendedPath: specialImg.recommendedPath,
                    categoryBadge: "TOGETHERNESS",
                    className: "w-full h-72 sm:h-80"
                  })
                : h("video", {
                    src: "./assets/videos/ebdd278b8b6b49c9a250033707052f1d.mp4",
                    autoPlay: true,
                    loop: true,
                    muted: true,
                    playsInline: true,
                    className: "w-full h-72 sm:h-80 object-cover rounded-sm"
                  })
            )
          )
        )
      )
    );
  }

  window.KuuberaHeroAbout = {
    HeroSection,
    VideoReelsCarouselSection,
    AboutSection,
    SpecialExperienceSection
  };
})();
