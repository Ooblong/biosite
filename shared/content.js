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
    { id: "instagram", label: "Instagram", url: "" },   // TO ADD
    { id: "tiktok",    label: "TikTok",    url: "" },   // TO ADD
    { id: "youtube",   label: "YouTube",   url: "" },   // TO ADD
    { id: "facebook",  label: "Facebook",  url: "" }    // TO ADD
  ],

  product: {
    name: "My Photo Gallery",
    price: "Free",
    kind: "Desktop HTML app",
    description: "Browse, search, filter and organise the photos and videos stored on your computer or external hard drive.",
    promise: "No cloud storage. No subscriptions.",
    compat: "Desktop only",
    compatNote: "Runs on a computer, not on phones or tablets. On your phone? Get the link by email and open it on your computer.",
    screenshot: "",                   // TO ADD: real screenshot. Replaces the illustrative preview everywhere.
    details: []                       // TO ADD: your product details, one string per line
  },

  // featured: true highlights a link. A link with no url shows as "Coming soon".
  links: [
    { id: "gallery",   label: "My Photo Gallery",          note: "Free desktop app", tag: "Free", featured: true, action: "get" },
    { id: "resources", label: "Free resources",            note: "Coming soon", url: "" },
    { id: "apps",      label: "Apps",                      note: "Coming soon", url: "" },
    { id: "prompts",   label: "Prompts",                   note: "Coming soon", url: "" },
    { id: "guides",    label: "Guides",                    note: "Coming soon", url: "" },
    { id: "projects",  label: "My website", note: "Coming soon", url: "" }
  ],

  // "My Creative Work" cards (shown on site 27). Add each url when ready: portfolio or Instagram.
  work: [
    { id: "web",    title: "Web Design",                   text: "Custom websites for Airbnbs, hotels, cafés and hospitality brands.", cta: "Explore my work", url: "" },  // TO ADD
    { id: "veya",   title: "Travel & Hospitality Content", text: "Photography and videography for brands, destinations and experiences.", cta: "Explore Veya", url: "",  // TO ADD
      // The three Polaroids. TEMPORARY placeholders (free Unsplash photos): replace each with your own,
      // e.g. "shared/work/veya-1.jpg" after putting the file in shared/work/.
      images: [
        "https://images.unsplash.com/photo-1661264083807-5e6a54fb12da?w=360&q=70&auto=format&fit=crop",  // TO REPLACE
        "https://images.unsplash.com/photo-1538534658409-30f2502cb010?w=360&q=70&auto=format&fit=crop",  // TO REPLACE
        "https://images.unsplash.com/photo-1617030524834-4a20aca6cd91?w=360&q=70&auto=format&fit=crop"   // TO REPLACE
      ] },
    { id: "art",    title: "Art & Creative Projects",      text: "A collection of my artwork, 3D modelling and creative explorations.",          cta: "Explore my art", url: "",  // TO ADD
      // Sketchbook pages, in order (use an even number: two pages show at a time). TEMPORARY placeholders
      // (free Unsplash images of public-domain drawings): replace each with your own, e.g. "shared/work/art-1.jpg".
      images: [
        "https://images.unsplash.com/photo-1762968755027-0d8b2795099a?w=400&q=70&auto=format&fit=crop",  // TO REPLACE
        "https://images.unsplash.com/photo-1761722623870-92c67920d08d?w=400&q=70&auto=format&fit=crop",  // TO REPLACE
        "https://images.unsplash.com/photo-1762970443873-0de2fd4aa37d?w=400&q=70&auto=format&fit=crop",  // TO REPLACE
        "https://images.unsplash.com/photo-1762114974411-6e2921da522c?w=400&q=70&auto=format&fit=crop"   // TO REPLACE
      ] }
  ],

  building: {
    name: "Something new",                 // TO ADD: your current project name
    status: "In progress. Details soon.",  // TO ADD: a short progress update
    url: ""                                // TO ADD (optional): link to follow along
  },

  newsletter: {
    intro: "Get updates when new apps, prompts and guides are ready.",
    consent: "Also email me about future products and offers (optional)"
  },

  download: {
    intro: "I'll email you the app.",
    optIn: "Also add me to the newsletter (optional)"
  },

  footer: {
    email: "sairah.gonzalezz@gmail.com",
    credit: "© 2026 Sairah González"
  }
};
