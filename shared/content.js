/* ─────────────────────────────────────────────────────────────
   THE ONE FILE TO EDIT. All the sites read from here.
   Leave a value "" and the site shows an honest "not added yet"
   state rather than a fake link.
   ───────────────────────────────────────────────────────────── */
window.SITE = {
  person: {
    name: "Sairah González",
    first: "Sairah",
    last: "González",
    initials: "SG",
    avatar: "shared/sairah.jpg",
    bio: "Starting from 0 in my 20s, exploring how to make money online as a creative."
  },

  socials: [
    { id: "instagram", label: "Instagram", url: "https://www.instagram.com/saisai.gonzalez/" },
    { id: "threads",   label: "Threads",   url: "https://www.threads.com/@saisai.gonzalez" },
    { id: "x",         label: "X",         url: "https://x.com/gonzalez_sairah" },
    { id: "tiktok",    label: "TikTok",    url: "https://www.tiktok.com/@saisaigonzalez" },
    { id: "youtube",   label: "YouTube",   url: "https://www.youtube.com/@saisai.creates" },
    { id: "facebook",  label: "Facebook",  url: "https://www.facebook.com/share/1DUgxLUCnJ/" },
    { id: "pinterest", label: "Pinterest", url: "https://www.pinterest.com/saisaigonzalezz/" },
    { id: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/sairah-gonz%C3%A1lez/" },
    { id: "email",     label: "Email",     url: "mailto:sairahgonzalezz@gmail.com" }
  ],

  product: {
    name: "Photo Gallery App",
    price: "Free",
    kind: "Desktop HTML app",
    description: "Browse, search, filter and organise the photos and videos stored on your computer or external hard drive.",
    promise: "No cloud storage. No subscriptions.",
    compat: "Desktop only",
    compatNote: "Works on a computer in Chrome or Microsoft Edge (not on phones, Safari or Firefox). iPhone videos play best in Edge. Needs internet the first time. Your photos stay on your computer: nothing is uploaded.",
    screenshot: "",                   // TO ADD: real screenshot. Replaces the illustrative preview everywhere.
    details: []                       // TO ADD: your product details, one string per line
  },

  // featured: true highlights a link. A link with no url shows as "Coming soon".
  links: [
    { id: "gallery",   label: "Photo Gallery App",         note: "Free desktop app", tag: "Free", featured: true, action: "get" },
    { id: "resources", label: "Free resources",            note: "Coming soon", url: "" },
    { id: "apps",      label: "Apps",                      note: "Coming soon", url: "" },
    { id: "prompts",   label: "Prompts",                   note: "Coming soon", url: "" },
    { id: "guides",    label: "Guides",                    note: "Coming soon", url: "" },
    { id: "projects",  label: "My website", note: "Coming soon", url: "" }
  ],

  // "My Creative Work" cards (shown on site 27). Add each url when ready: portfolio or Instagram.
  work: [
    { id: "web",    title: "Websites I've built",          text: "Custom websites for Airbnbs, hotels, cafés and hospitality brands.", cta: "Explore my websites", url: "websites.html" },  // opens the Websites page on site 27
    { id: "brand",  title: "Branding & Marketing",         text: "Brand identities, visual design and marketing projects created through Oplex Digital.", cta: "Explore Oplex", url: "portfolio/",  // opens the portfolio page on site 27 (sites/27-ivory/portfolio/)
      look: "color",  // "color" = the slides in full colour; "mono" = the slides in black and white; "editorial" = the type cards below
      // Editorial cards (bottom of the stack first, the last one is the card on top). theme: "dark" or "light"; img = a black-and-white photo card
      editorial: [
        { title: "Sama",         sub: "Brand identity",      img: "shared/work/brand-cards/c01.webp" },
        { title: "Oplex",        sub: "Digital studio",      theme: "dark" },
        { title: "Curecode",     sub: "Motion graphics",     img: "shared/work/brand-cards/c02.webp" },
        { title: "Logos",        sub: "Selected marks",      theme: "light" },
        { title: "Smart UPVC",   sub: "Social campaign",     img: "shared/work/brand-cards/c03.webp" },
        { title: "Wintech",      sub: "Social campaign",     theme: "dark" },
        { title: "Ajyal",        sub: "Web & Google Ads",    img: "shared/work/brand-cards/c08.webp" },
        { title: "3M",           sub: "Identity system",     theme: "light" },
        { title: "Amel Reef",    sub: "Restaurant campaign", img: "shared/work/brand-cards/c12.webp" },
        { title: "Swisscare",    sub: "Brand strategy",      theme: "dark" },
        { title: "Promo",        sub: "Video edits",         img: "shared/work/brand-cards/c10.webp" },
        { title: "Christmas",    sub: "Seasonal campaign",   theme: "light" },
        { title: "DAYM",         sub: "Brand identity",      img: "shared/work/brand-cards/c13.webp" },
        { title: "Sairah",       sub: "Branding & Marketing", theme: "dark" }
      ],
      // The fanning cards: slides from the portfolio PDF, 16:9. The last one is the top of the stack.
      images: [
        "shared/work/brand-cards/c01.webp", "shared/work/brand-cards/c02.webp", "shared/work/brand-cards/c03.webp",
        "shared/work/brand-cards/c04.webp", "shared/work/brand-cards/c05.webp", "shared/work/brand-cards/c06.webp",
        "shared/work/brand-cards/c07.webp", "shared/work/brand-cards/c08.webp", "shared/work/brand-cards/c09.webp",
        "shared/work/brand-cards/c10.webp", "shared/work/brand-cards/c11.webp", "shared/work/brand-cards/c12.webp",
        "shared/work/brand-cards/c13.webp", "shared/work/brand-cards/c14.webp",
        "shared/work/brand-cards/cover.webp"   // top card: the portfolio cover (what shows when the fan is closed)
      ] },
    { id: "veya",   title: "Travel & Hospitality Content", text: "Photography and videography for brands, destinations and experiences.", cta: "Explore Veya", url: "https://sairahgonzalez.oplex.ai/",
      // The three Polaroids (left, middle on top, right): Sairah's own photos from sairahgonzalez.oplex.ai.
      // Swap any of them by replacing the file or changing its path.
      images: [
        "shared/work/veya-2.jpg",  // left: lobby lounge with sculpture (photo-21)
        "shared/work/veya-1.jpg",  // middle: brunch spread (photo-26)
        "shared/work/veya-3.jpg"   // right: frescoed dome (photo-08)
      ] },
    { id: "art",    title: "Art & Creative Projects",      text: "A collection of my artwork, 3D modelling and creative explorations.",          cta: "Explore my art", url: "https://www.instagram.com/sairahgonzalez/",
      // Sketchbook pages, in order (use an even number: two pages show at a time). TEMPORARY placeholders
      // (free Unsplash images of public-domain drawings): replace each with your own, e.g. "shared/work/art-1.jpg".
      images: [
        "shared/work/art-2.jpg",  // Sairah's magnolia (from her Instagram)
        "shared/work/art-1.jpg",  // Sairah's coloured-pencil calligraphy (from her Instagram)
        "shared/work/art-3.jpg",  // Sairah's graphite hair study (from her Instagram)
        "shared/work/art-4.jpg"   // Sairah's gold calligraphy, turned to run down the page (from her Instagram)
      ] }
  ],

  // "Websites I've built" page (site 27). One card per website. shot = a full-length screenshot that
  // scrolls inside the card; video = optional screen recording shown instead (plays silently on a loop);
  // start = seconds into the video where it should begin and loop back to;
  // url = the live site (optional; leave "" to show no Visit button);
  // group: "other" lists it under "Other websites I've built" instead of the hospitality list.
  websites: [
    { name: "Epsom Stays", kind: "Boutique short-stay homes", note: "Epsom, Surrey", shot: "shared/work/site-epsom-full.jpg", video: "shared/work/site-epsom.mp4", url: "https://epsomstays.oplex.ai/" },
    { name: "On Cabin Time", kind: "Scandinavian-inspired cabin for two", note: "Faraday, Ontario", shot: "shared/work/site-ontario-full.jpg", url: "https://oncabintime.oplex.ai/" },
    { name: "Seas the Day Together", kind: "Beachfront condo", note: "Panama City Beach", shot: "shared/work/site-seastheday-full.jpg", video: "shared/work/site-seastheday.mp4", url: "https://seastheday.oplex.ai/" },
    { name: "Sunlit & Saltwater Escapes", kind: "Luxury vacation homes", note: "Florida Nature Coast", shot: "shared/work/site-floridaescapes-full.jpg", url: "https://floridaescapes.oplex.ai/" },
    { name: "Oplex Builds", kind: "Scaffolding rental & access solutions", note: "Saudi Arabia", shot: "shared/work/site-oplexbuilds-full.jpg", url: "https://oplexbuilds.com/", group: "other" }
  ],

  building: {
    name: "Something new",                 // TO ADD: your current project name
    status: "In progress. Details soon.",  // TO ADD: a short progress update
    url: ""                                // TO ADD (optional): link to follow along
  },

  newsletter: {
    intro: "Get updates when new apps, prompts and guides are ready.",
    consent: "Also email me about future products and offers (optional)",
    // shown in the card after someone subscribes
    thanks: {
      title: "You're on the list!",
      text: "Thank you for being here. I'll keep you in the loop when something new is ready.",
      sign: "See you in your inbox ♡"
    }
  },

  // The "Get it free" pop-up: a mini landing page for the Photo Gallery App
  download: {
    badge: "Free digital product",              // the small label at the top
    shine: "Free",                              // the word of the badge that is shiny gold
    title: "Your memories, beautifully organised.",
    intro: "A free desktop photo gallery app to rediscover and enjoy your favourite photographs.",
    requirement: "Desktop only · Chrome or Microsoft Edge",   // always visible, above the form
    button: "Get my free app →",
    privacy: "Your photos stay on your computer.",
    detailsLabel: "Requirements & details",     // the expandable section under the form
    details: [
      "Works on desktop in Chrome or Microsoft Edge, on Windows or Mac. It doesn't run on phones or tablets, or in Safari or Firefox.",
      "iPhone videos play best in Edge.",
      "Needs an internet connection the first time (for fonts and HEIC photo conversion).",
      "Reads your photos straight from your computer or hard drive. Nothing is copied or uploaded.",
      "Arrives by email: tap the button in the email to open it."
    ],
    optIn: "Also add me to the newsletter (optional)",
    // The "gift" screen shown after someone signs up. {name} becomes their first name.
    success: {
      title: "A little gift for you.",
      subtitle: "Your Photo Gallery App is on its way, {name}!",
      steps: [                                   // \n = where the line breaks
        ["Check your inbox", "Open your email and select\nOpen Photo Gallery App."],
        ["Enjoy your gallery", "Open it on your computer\nusing Chrome or Edge."]
      ],
      helper: "Can't find the email? Check your spam or junk folder.",
      done: "Done"
    }
  },

  footer: {
    email: "sairahgonzalezz@gmail.com",
    credit: "© 2026 Sairah González. All rights reserved."
  }
};
