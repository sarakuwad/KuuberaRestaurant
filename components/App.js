/**
 * ============================================================================
 * KUUBERA PURE VEG — MAIN APPLICATION ROUTER & DEDICATED PAGE VIEWS
 * ============================================================================
 * Clean Multi-Page SPA Routing (Real Direct URLs via History API + Hash Fallback):
 * - `/`        -> Home (Compact Full-Screen Actual Ambience + 6 Nav Cards)
 * - `/about`   -> Our Story
 * - `/menu`    -> Our Menu
 * - `/lawns`   -> Kuubera Lawns (Outdoor Events & Celebrations)
 * - `/gallery` -> Gallery (Actual Photos + 24 Official Reels)
 * - `/reviews` -> Customer Reviews
 * - `/contact` -> Contact Us
 * - `/book`    -> Book a Table (Dedicated Reservation Enquiry Page)
 * ============================================================================
 */

(function () {
  const h = React.createElement;
  const { Navbar, Footer } = window.KuuberaLayout;
  const { HeroSection, VideoReelsCarouselSection, AboutSection, SpecialExperienceSection } = window.KuuberaHeroAbout;
  const { LawnsShowcaseSection, KuuberaLawnsPage } = window.KuuberaLawns;
  const { SignatureDishesSection, InteractiveMenuSection } = window.KuuberaMenu;
  const { GallerySection, ReviewsSection } = window.KuuberaGalleryReviews;
  const { ContactLocationSection, BookTablePage, ReservationModal, PrintableMenuModal } = window.KuuberaContactModals;
  const { WhatsAppEnquiryModal } = window.KuuberaEnquiry;
  const { OwnerAdminDrawer } = window.KuuberaAdmin;
  const { GoldOrnamentDivider } = window.KuuberaBrand;

  const ROUTE_TO_PAGE = {
    "/": "home",
    "/home": "home",
    "/about": "about",
    "/our-story": "about",
    "/menu": "menu",
    "/lawns": "lawns",
    "/gallery": "gallery",
    "/reviews": "reviews",
    "/contact": "contact",
    "/book": "book"
  };

  const PAGE_TO_PATH = {
    home: "/",
    about: "/about",
    menu: "/menu",
    lawns: "/lawns",
    gallery: "/gallery",
    reviews: "/reviews",
    contact: "/contact",
    book: "/book"
  };

  const PAGE_META = {
    home: {
      title: "KUUBERA PURE VEG | Premium Vegetarian Restaurant at Varve Budruk, Pune",
      subtitle: "Where Every Meal Becomes a Royal Experience."
    },
    about: {
      title: "Our Story | The Art of Pure Vegetarian Dining — Kuubera Pure Veg, Pune",
      heading: "OUR STORY",
      subtitle: "The Art of Pure Vegetarian Dining & Warm Family Hospitality at Varve Budruk, Pune"
    },
    menu: {
      title: "Our Menu | 14-Category Pure Veg & Jain Multi-Cuisine Menu — Kuubera Pure Veg",
      heading: "OUR MENU",
      subtitle: "South Indian, North Indian, Punjabi, Chinese, Pav Bhaji & Special Jain Delicacies"
    },
    lawns: {
      title: "Kuubera Lawns | Outdoor Events, Weddings, Corporate Gatherings & Celebrations — Pune",
      heading: "KUUBERA LAWNS",
      subtitle: "Open-Air Venue for Weddings, Corporate Events, Birthdays & Festivities at Varve Budruk, Pune"
    },
    gallery: {
      title: "Gallery | A Glimpse of Kuubera (@_kuubera_) — Interiors, Ambience & Food",
      heading: "GALLERY",
      subtitle: "Actual Photographs & Moments from Kuubera Pure Veg & Kuubera Lawns (@_kuubera_)"
    },
    reviews: {
      title: "Customer Reviews | What Our Guests Say — Kuubera Pure Veg (4.6 ★ Rated)",
      heading: "CUSTOMER REVIEWS",
      subtitle: "Verified Experiences from Families & Highway Travellers at Varve Budruk, Pune"
    },
    contact: {
      title: "Contact Us | Visit Kuubera Pure Veg, Gat No. 91, Varve Budruk, Pune",
      heading: "CONTACT US",
      subtitle: "Gat No. 91, Varve Budruk, Near Khed Shivapur Toll Naka, Pune – 412205 • +91 90281 67333"
    },
    book: {
      title: "Book a Table | Reservation Enquiry — Kuubera Pure Veg, Varve Budruk, Pune",
      heading: "BOOK A TABLE",
      subtitle: "Submit a Table Reservation Enquiry • Open Daily: 7:00 AM – 11:00 PM"
    }
  };

  function resolvePageFromLocation() {
    // 1. Check real pathname first (/about, /menu, /book, etc.)
    const rawPath = (window.location.pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
    if (ROUTE_TO_PAGE[rawPath]) {
      return ROUTE_TO_PAGE[rawPath];
    }
    // 2. Fallback to legacy hash links (#about, #menu, etc.)
    const hash = (window.location.hash || "").replace(/^#\/?/, "").toLowerCase();
    if (hash && PAGE_TO_PATH[hash]) {
      return hash;
    }
    return "home";
  }

  // Royal Inner Page Hero Banner
  function InnerPageBanner({ heading, subtitle, onBackHome }) {
    return h(
      "div",
      {
        className:
          "relative bg-[#091735] text-[#FFF9EF] py-12 sm:py-16 px-4 border-b border-[#D4AF37]/50 overflow-hidden"
      },
      h("div", {
        className:
          "absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,38,92,0.9)_0%,_rgba(9,23,53,1)_80%)] pointer-events-none"
      }),
      h(
        "div",
        { className: "relative z-10 max-w-4xl mx-auto text-center" },
        h(
          "div",
          {
            className:
              "inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E8D7A5] mb-3"
          },
          h(
            "a",
            {
              href: "/",
              onClick: (e) => {
                e.preventDefault();
                onBackHome();
              },
              className: "hover:text-[#D4AF37] transition-colors"
            },
            "HOME"
          ),
          h("span", { className: "text-[#D4AF37]" }, "◆"),
          h("span", { className: "text-[#D4AF37] font-semibold" }, heading)
        ),
        h(
          "h1",
          {
            className:
              "font-serif text-3xl sm:text-5xl font-bold uppercase tracking-wider text-[#D4AF37]"
          },
          heading
        ),
        h(GoldOrnamentDivider, { className: "my-3" }),
        h(
          "p",
          { className: "text-sm sm:text-base text-[#E8D7A5]/90 max-w-2xl mx-auto" },
          subtitle
        )
      )
    );
  }

  function App() {
    // Load initial data from editable `/data/*.js` files (with optional localStorage overrides from Admin Studio)
    const [config, setConfig] = React.useState(() => {
      try {
        const saved = localStorage.getItem("kuubera_config_v6");
        return saved ? JSON.parse(saved) : window.KUUBERA_CONFIG;
      } catch (e) {
        return window.KUUBERA_CONFIG;
      }
    });

    const [menuItems, setMenuItems] = React.useState(() => {
      try {
        const saved = localStorage.getItem("kuubera_menu_v6");
        return saved ? JSON.parse(saved) : window.KUUBERA_MENU_ITEMS;
      } catch (e) {
        return window.KUUBERA_MENU_ITEMS;
      }
    });

    const [signatureDishes, setSignatureDishes] = React.useState(() => {
      try {
        const saved = localStorage.getItem("kuubera_signatures_v6");
        return saved ? JSON.parse(saved) : window.KUUBERA_SIGNATURE_DISHES;
      } catch (e) {
        return window.KUUBERA_SIGNATURE_DISHES;
      }
    });

    const [galleryItems, setGalleryItems] = React.useState(() => {
      try {
        const saved = localStorage.getItem("kuubera_gallery_v6");
        return saved ? JSON.parse(saved) : window.KUUBERA_GALLERY_ITEMS;
      } catch (e) {
        return window.KUUBERA_GALLERY_ITEMS;
      }
    });

    const categories = window.KUUBERA_MENU_CATEGORIES;
    const galleryCategories = window.KUUBERA_GALLERY_CATEGORIES;
    const reviews = window.KUUBERA_REVIEWS;
    const videos = window.KUUBERA_VIDEOS || [];

    // Persist owner edits automatically
    React.useEffect(() => {
      try {
        localStorage.setItem("kuubera_config_v6", JSON.stringify(config));
      } catch (e) {}
    }, [config]);

    React.useEffect(() => {
      try {
        localStorage.setItem("kuubera_menu_v6", JSON.stringify(menuItems));
      } catch (e) {}
    }, [menuItems]);

    React.useEffect(() => {
      try {
        localStorage.setItem("kuubera_signatures_v6", JSON.stringify(signatureDishes));
      } catch (e) {}
    }, [signatureDishes]);

    React.useEffect(() => {
      try {
        localStorage.setItem("kuubera_gallery_v6", JSON.stringify(galleryItems));
      } catch (e) {}
    }, [galleryItems]);

    const handleResetToDefaults = () => {
      try {
        localStorage.removeItem("kuubera_config_v6");
        localStorage.removeItem("kuubera_menu_v6");
        localStorage.removeItem("kuubera_signatures_v6");
        localStorage.removeItem("kuubera_gallery_v6");
      } catch (e) {}
      setConfig(window.KUUBERA_CONFIG);
      setMenuItems(window.KUUBERA_MENU_ITEMS);
      setSignatureDishes(window.KUUBERA_SIGNATURE_DISHES);
      setGalleryItems(window.KUUBERA_GALLERY_ITEMS);
    };

    const [currentPage, setCurrentPage] = React.useState(resolvePageFromLocation);
    const [lawnsEventFocus, setLawnsEventFocus] = React.useState("Weddings & Receptions");
    const [reservationModalOpen, setReservationModalOpen] = React.useState(false);
    const [whatsappModalOpen, setWhatsappModalOpen] = React.useState(false);
    const [printableMenuOpen, setPrintableMenuOpen] = React.useState(false);
    const [adminDrawerOpen, setAdminDrawerOpen] = React.useState(false);

    // Sync with Browser Back / Forward buttons & Hash links
    React.useEffect(() => {
      const handleLocationChange = () => {
        const hash = (window.location.hash || "").replace(/^#\/?/, "").toLowerCase();
        if (hash === "admin") {
          setAdminDrawerOpen(true);
          return;
        }
        setCurrentPage(resolvePageFromLocation());
        window.scrollTo({ top: 0, behavior: "smooth" });
      };

      window.addEventListener("popstate", handleLocationChange);
      window.addEventListener("hashchange", handleLocationChange);
      return () => {
        window.removeEventListener("popstate", handleLocationChange);
        window.removeEventListener("hashchange", handleLocationChange);
      };
    }, []);

    // Update document title dynamically for SEO
    React.useEffect(() => {
      const meta = PAGE_META[currentPage] || PAGE_META.home;
      document.title = meta.title;
    }, [currentPage]);

    // Clean History API navigation (real URLs: /, /about, /menu, /lawns, /gallery, /reviews, /contact, /book)
    const navigateTo = (pageId) => {
      const targetPage = PAGE_TO_PATH[pageId] ? pageId : "home";
      const targetPath = PAGE_TO_PATH[targetPage];
      setCurrentPage(targetPage);
      try {
        if (window.location.protocol !== "file:") {
          window.history.pushState({ page: targetPage }, "", targetPath);
        } else {
          window.location.hash = targetPage;
        }
      } catch (e) {
        window.location.hash = targetPage;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return h(
      "div",
      { className: "min-h-screen flex flex-col bg-[#091735] text-[#FFF9EF] selection:bg-[#D4AF37] selection:text-[#091735]" },
      // Sticky Royal Navigation Bar
      h(Navbar, {
        currentPage,
        onNavigate: navigateTo,
        onOpenReservation: () => navigateTo("book"),
        config
      }),

      // Dedicated Page View Container with Smooth Page Transitions
      h(
        "main",
        { key: currentPage, className: "flex-1 animate-pageReveal" },

        // ==================== ROUTE: / (COMPACT FULL-SCREEN AMBIENCE HOMEPAGE — NO ENDLESS SCROLLING) ====================
        currentPage === "home" &&
          h(HeroSection, {
            config,
            onNavigate: navigateTo,
            onExploreKuubera: () => navigateTo("about"),
            onExploreMenu: () => navigateTo("menu")
          }),

        // ==================== ROUTE: /about (OUR STORY) ====================
        currentPage === "about" &&
          h(
            React.Fragment,
            null,
            h(InnerPageBanner, {
              heading: PAGE_META.about.heading,
              subtitle: PAGE_META.about.subtitle,
              onBackHome: () => navigateTo("home")
            }),
            h(AboutSection, {
              config,
              isFullPage: true,
              onNavigate: navigateTo
            }),
            h(SpecialExperienceSection, {
              config,
              onOpenReservation: () => navigateTo("book"),
              onExploreMenu: () => navigateTo("menu")
            })
          ),

        // ==================== ROUTE: /menu (OUR MENU) ====================
        currentPage === "menu" &&
          h(
            React.Fragment,
            null,
            h(InnerPageBanner, {
              heading: PAGE_META.menu.heading,
              subtitle: PAGE_META.menu.subtitle,
              onBackHome: () => navigateTo("home")
            }),
            h(SignatureDishesSection, {
              signatureDishes,
              onExploreFullMenu: () => {
                const el = document.getElementById("menu-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }
            }),
            h(InteractiveMenuSection, {
              categories,
              menuItems,
              config,
              isFullPage: true,
              onOpenPrintableMenu: () => setPrintableMenuOpen(true)
            })
          ),

        // ==================== ROUTE: /lawns (KUUBERA LAWNS — OUTDOOR EVENTS) ====================
        currentPage === "lawns" &&
          h(KuuberaLawnsPage, {
            config,
            onNavigate: navigateTo,
            initialEventType: lawnsEventFocus
          }),

        // ==================== ROUTE: /gallery (GALLERY & OFFICIAL REELS) ====================
        currentPage === "gallery" &&
          h(
            React.Fragment,
            null,
            h(InnerPageBanner, {
              heading: PAGE_META.gallery.heading,
              subtitle: PAGE_META.gallery.subtitle,
              onBackHome: () => navigateTo("home")
            }),
            h(GallerySection, {
              categories: galleryCategories,
              galleryItems,
              config,
              isFullPage: true
            }),
            h(VideoReelsCarouselSection, {
              videos,
              config
            })
          ),

        // ==================== ROUTE: /reviews (CUSTOMER REVIEWS) ====================
        currentPage === "reviews" &&
          h(
            React.Fragment,
            null,
            h(InnerPageBanner, {
              heading: PAGE_META.reviews.heading,
              subtitle: PAGE_META.reviews.subtitle,
              onBackHome: () => navigateTo("home")
            }),
            h(ReviewsSection, {
              reviews,
              config,
              isFullPage: true
            })
          ),

        // ==================== ROUTE: /contact (CONTACT US) ====================
        currentPage === "contact" &&
          h(
            React.Fragment,
            null,
            h(InnerPageBanner, {
              heading: PAGE_META.contact.heading,
              subtitle: PAGE_META.contact.subtitle,
              onBackHome: () => navigateTo("home")
            }),
            h(ContactLocationSection, {
              config,
              onOpenWhatsAppEnquiry: () => setWhatsappModalOpen(true)
            })
          ),

        // ==================== ROUTE: /book (BOOK A TABLE) ====================
        currentPage === "book" &&
          h(
            React.Fragment,
            null,
            h(InnerPageBanner, {
              heading: PAGE_META.book.heading,
              subtitle: PAGE_META.book.subtitle,
              onBackHome: () => navigateTo("home")
            }),
            h(BookTablePage, {
              config,
              onNavigate: navigateTo
            })
          )
      ),

      // Royal Footer (Shown on dedicated inner pages; keeps Homepage compact within 1 viewport!)
      currentPage !== "home" &&
        h(Footer, {
          onNavigate: navigateTo,
          onOpenReservation: () => navigateTo("book"),
          onOpenWhatsAppEnquiry: () => setWhatsappModalOpen(true),
          onOpenAdmin: () => setAdminDrawerOpen(true),
          config
        }),

      // Floating WhatsApp Enquiry Button (Opens Unified Enquiry Router)
      currentPage !== "home" &&
        h(
          "div",
          {
            className: "fixed bottom-5 right-5 z-40 flex items-center gap-2 no-print"
          },
          h(
            "button",
            {
              type: "button",
              onClick: () => setWhatsappModalOpen(true),
              "aria-label": "Send WhatsApp Enquiry to Kuubera Pure Veg",
              className:
                "inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white font-semibold text-xs uppercase tracking-wider shadow-[0_6px_20px_rgba(5,150,105,0.5)] border border-[#D4AF37] hover:bg-emerald-500 hover:scale-105 transition-all"
            },
            h("span", { className: "w-2 h-2 rounded-full bg-white animate-ping" }),
            "WhatsApp"
          )
        ),

      // Modals & Owner Admin Studio Drawer
      h(WhatsAppEnquiryModal, {
        isOpen: whatsappModalOpen,
        onClose: () => setWhatsappModalOpen(false),
        config
      }),
      h(ReservationModal, {
        isOpen: reservationModalOpen,
        onClose: () => setReservationModalOpen(false),
        config
      }),
      h(PrintableMenuModal, {
        isOpen: printableMenuOpen,
        onClose: () => setPrintableMenuOpen(false),
        categories,
        menuItems,
        config
      }),
      h(OwnerAdminDrawer, {
        isOpen: adminDrawerOpen,
        onClose: () => setAdminDrawerOpen(false),
        config,
        setConfig,
        menuItems,
        setMenuItems,
        signatureDishes,
        setSignatureDishes,
        galleryItems,
        setGalleryItems,
        categories,
        galleryCategories,
        onResetToDefaults: handleResetToDefaults
      })
    );
  }

  // Mount React 18 Root
  const rootEl = document.getElementById("root");
  if (rootEl) {
    const root = ReactDOM.createRoot(rootEl);
    root.render(h(App));
  }
})();
