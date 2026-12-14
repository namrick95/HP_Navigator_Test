// Demo configuration. Everything a viewer sees on the page comes from this file and library.js.
window.DEMO_CONFIG = {
  // --- Genesys Cloud Web Messenger -------------------------------------------------------
  // Admin > Message > Messenger Deployments > (deployment) > copy these from the snippet.
  messenger: {
    deploymentId: "c5bbd5e4-436b-44ba-bbcd-30ebf122bb40",
    environment: "prod", // e.g. prod, prod-usw2, prod-euw1 (must match the snippet)
    bootstrapUrl: "https://apps.mypurecloud.com/genesys-bootstrap/genesys.min.js"
  },

  // --- The mock mobile website shown inside the phone ----------------------------------------
  site: {
    name: "HP",
    initials: "HP",
    colors: { primary: "#024ad8", dark: "#0b1530", tint: "#e9effc" },
    navTabs: ["Home", "Business", "Support"],
    heroTitle: "Hi, this is Hewie",
    heroText: "Tell our AI assistant what you need in your own words: shopping, orders, repairs, tech support and more.",
    chatButtonLabel: "Chat with Hewie",
    tilesTitle: "How can we help?",
    tiles: [
      { title: "Shop", subtitle: "Laptops, printers, deals" },
      { title: "Orders", subtitle: "Track, return, cancel" },
      { title: "Tech support", subtitle: "PCs, printers, accessories" },
      { title: "Warranty & repair", subtitle: "Care Packs, service cases" }
    ],
    bannerTitle: "Not sure where to start? Just ask.",
    bannerText: "Hewie understands what you need and gets you to the right place.",
    tasksTitle: "Popular topics",
    tasks: [
      { title: "Instant Ink", subtitle: "Plans, billing, shipments" },
      { title: "Ink, toner and paper", subtitle: "Find the right supplies" },
      { title: "Business accounts", subtitle: "Volume quotes and business pricing" },
      { title: "Report a scam or safety issue", subtitle: "Suspicious calls, swelling batteries" }
    ]
  },

  // --- The panel beside the phone ------------------------------------------------------------
  panel: {
    libraryTitle: "Intent library",
    libraryHint: "Tap a quoted line or input to copy it",
    infoCard: {
      title: "How to test",
      rows: [
        { label: "Intents", value: "23 in 3 categories" },
        { label: "Clarifies", value: "Ink type, product type, personal or business" },
        { label: "Readout", value: "Intent Recognized: <intent>, Attributes: <values>" },
        { label: "Tip", value: "Start with \"Disambiguation Examples\", then try your own phrasing" }
      ]
    },
    note: "Demo prototype built by Genesys. Not a live HP website. Don't enter real personal information."
  }
};
