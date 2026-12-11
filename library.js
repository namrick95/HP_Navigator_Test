// Built from the HP Navigator flow (one category, 23 intents) and its disambiguation design:
// ink question, product question, segment asked only when missing, readout + reset per loop.
window.DEMO_LIBRARY = {
  "sections": [
    {
      "title": "How disambiguation works",
      "icon": "info",
      "items": [
        {
          "title": "Ink: cartridges, Instant Ink or All-In Plan",
          "subtitle": "A general ink request gets one question, then the right intent",
          "tag": "Disambiguation",
          "say": [
            "I need ink for my printer",
            "all in plan",
            "personal"
          ],
          "expect": "Navigator asks \"Are you looking to buy ink cartridges, or is this for an Instant Ink subscription or an All-In Plan?\" Your answer picks InkTonerSupplies (cartridges, HHO), InstantInk or AllInPlanHPPlus (CSS). Then the flow asks the segment if it is missing.",
          "passWhen": [
            "Asks the ink question before choosing an intent",
            "\"all in plan\" lands on AllInPlanHPPlus, \"Instant Ink\" on InstantInk, \"cartridges\" on InkTonerSupplies",
            "Never routes a request to buy ink to PrinterTechSupport or a shopping intent"
          ]
        },
        {
          "title": "Shopping: which product?",
          "subtitle": "A purchase with no product named gets the product question",
          "tag": "Disambiguation",
          "say": [
            "I need to make a purchase for my company",
            "computer"
          ],
          "expect": "Navigator asks \"Are you shopping for a computer, a printer, or a monitor or accessory?\" and picks ShopComputer, ShopPrinter or ShopMonitorAccessory. \"For my company\" is saved as the business segment, so no segment question follows.",
          "passWhen": [
            "Asks the product question",
            "Lands on ShopComputer (not BusinessAccountPricing)",
            "Readout shows \"Attributes: business, computer\""
          ]
        },
        {
          "title": "Segment: asked only when missing",
          "subtitle": "Personal or business is captured from what you say, or asked once",
          "tag": "Disambiguation",
          "say": [
            "I want to buy a laptop",
            "personal",
            "I want to buy a laptop for my business"
          ],
          "expect": "After the intent is recognized, the flow checks customer_segment. If you didn't mention it, it asks \"Is this for personal use or for a business?\" If you did (\"for my business\", \"for home\"), it skips the question.",
          "passWhen": [
            "First request: segment question asked, \"personal\" accepted on the first try",
            "Second request: no segment question; readout shows business"
          ]
        },
        {
          "title": "Readout and \"anything else?\" loop",
          "subtitle": "Each request ends with the intent and captured attributes, then resets",
          "tag": "Flow",
          "say": [
            "I need ink for my printer",
            "Instant Ink",
            "business",
            "I want to buy a monitor"
          ],
          "expect": "Each request ends with \"Intent Recognized: <intent>, Attributes: <segment>, <other saved values>\", then \"Is there anything else I can help you with?\". Attributes are cleared between requests, so the second request shows only its own values.",
          "passWhen": [
            "Readout follows the format above",
            "Second request does not repeat Instant Ink or business from the first",
            "Second request asks the segment again"
          ]
        }
      ]
    },
    {
      "title": "Shopping and pricing",
      "icon": "money",
      "items": [
        {
          "title": "Shop Computer",
          "subtitle": "Caller wants to buy a new HP laptop, desktop, workstation or Chromebook, or help choosing…",
          "say": [
            "I want to buy a new laptop",
            "I need a desktop for gaming"
          ],
          "expect": "Navigator matches ShopComputer. Caller wants to buy a new HP laptop, desktop, workstation or Chromebook, or help choosing one.",
          "passWhen": [
            "Recognized intent is ShopComputer",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ShopComputer, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ShopComputer"
            }
          ]
        },
        {
          "title": "Shop Printer",
          "subtitle": "Caller wants to buy a new HP printer (inkjet, laser, all-in-one), or help choosing one.",
          "say": [
            "I want to buy a printer",
            "help me pick a laser printer for my office"
          ],
          "expect": "Navigator matches ShopPrinter. Caller wants to buy a new HP printer (inkjet, laser, all-in-one), or help choosing one.",
          "passWhen": [
            "Recognized intent is ShopPrinter",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ShopPrinter, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ShopPrinter"
            }
          ]
        },
        {
          "title": "Shop Monitor Accessory",
          "subtitle": "Caller wants to buy a new HP monitor or accessory (keyboard, mouse, headset, dock, bag, we…",
          "say": [
            "I need a new monitor",
            "I want to buy a wireless mouse and keyboard"
          ],
          "expect": "Navigator matches ShopMonitorAccessory. Caller wants to buy a new HP monitor or accessory (keyboard, mouse, headset, dock, bag, webcam), or help choosing one.",
          "passWhen": [
            "Recognized intent is ShopMonitorAccessory",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ShopMonitorAccessory, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ShopMonitorAccessory"
            }
          ]
        },
        {
          "title": "Pricing Promotions Payment",
          "subtitle": "Caller asks about prices, deals, promo or coupon codes, discount programs, price matching,…",
          "say": [
            "do you have any deals right now",
            "my promo code isn't working"
          ],
          "expect": "Navigator matches PricingPromotionsPayment. Caller asks about prices, deals, promo or coupon codes, discount programs, price matching, HP financing, or a payment or checkout problem on the HP Store.",
          "passWhen": [
            "Recognized intent is PricingPromotionsPayment",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: PricingPromotionsPayment, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "PricingPromotionsPayment"
            }
          ]
        },
        {
          "title": "Business Account Pricing",
          "subtitle": "Not for buying or making a purchase for a company or business, even with no product named…",
          "say": [
            "I want to set up a business account",
            "can I get a volume quote for 50 laptops"
          ],
          "expect": "Navigator matches BusinessAccountPricing. Not for buying or making a purchase for a company or business, even with no product named (that is ShopComputer, ShopPrinter or ShopMonitorAccessory). Only for business-account services: opening or managing an HP business account, volume pricing or quotes, tax-exempt purchasing, fleet or device management, Poly meeting-room devices, or priority commercial support.",
          "passWhen": [
            "Recognized intent is BusinessAccountPricing",
            "Buying for a company with no account or volume ask goes to a shopping intent instead",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: BusinessAccountPricing, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "BusinessAccountPricing"
            }
          ]
        }
      ]
    },
    {
      "title": "Ink and subscriptions",
      "icon": "person",
      "items": [
        {
          "title": "Ink Toner Supplies",
          "subtitle": "Caller wants individual HP ink or toner cartridges or paper as a one-time purchase, or a r…",
          "say": [
            "I need ink cartridges for my printer",
            "what toner fits my LaserJet"
          ],
          "expect": "Navigator matches InkTonerSupplies. Caller wants individual HP ink or toner cartridges or paper as a one-time purchase, or a replacement for a defective cartridge.",
          "passWhen": [
            "Recognized intent is InkTonerSupplies",
            "A plain \"I need ink\" gets the ink question first",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: InkTonerSupplies, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "InkTonerSupplies"
            }
          ]
        },
        {
          "title": "Instant Ink",
          "subtitle": "Caller has or wants an HP Instant Ink subscription (enrolling, billing, shipments, cancell…",
          "say": [
            "I want to sign up for Instant Ink",
            "my Instant Ink shipment didn't arrive"
          ],
          "expect": "Navigator matches InstantInk. Caller has or wants an HP Instant Ink subscription (enrolling, billing, shipments, cancelling).",
          "passWhen": [
            "Recognized intent is InstantInk",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: InstantInk, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "InstantInk"
            }
          ]
        },
        {
          "title": "All In Plan HP Plus",
          "subtitle": "Caller has or wants the HP All-In Plan, which bundles printer and ink, or asks about HP+.",
          "say": [
            "what is the HP All-In Plan",
            "I want to cancel my All-In Plan"
          ],
          "expect": "Navigator matches AllInPlanHPPlus. Caller has or wants the HP All-In Plan, which bundles printer and ink, or asks about HP+.",
          "passWhen": [
            "Recognized intent is AllInPlanHPPlus",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: AllInPlanHPPlus, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "AllInPlanHPPlus"
            }
          ]
        }
      ]
    },
    {
      "title": "Orders and returns",
      "icon": "list",
      "items": [
        {
          "title": "Order Status Delivery",
          "subtitle": "Caller already placed an HP Store order and asks about its status, tracking, delivery, cha…",
          "say": [
            "where is my order",
            "my package arrived damaged"
          ],
          "expect": "Navigator matches OrderStatusDelivery. Caller already placed an HP Store order and asks about its status, tracking, delivery, changes, invoice or a charge.",
          "passWhen": [
            "Recognized intent is OrderStatusDelivery",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: OrderStatusDelivery, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "OrderStatusDelivery"
            }
          ]
        },
        {
          "title": "Returns Refunds Cancellations",
          "subtitle": "Caller wants to cancel an HP Store order, return or exchange a product, or check on a retu…",
          "say": [
            "I want to return my laptop",
            "where is my refund"
          ],
          "expect": "Navigator matches ReturnsRefundsCancellations. Caller wants to cancel an HP Store order, return or exchange a product, or check on a return or refund.",
          "passWhen": [
            "Recognized intent is ReturnsRefundsCancellations",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ReturnsRefundsCancellations, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ReturnsRefundsCancellations"
            }
          ]
        }
      ]
    },
    {
      "title": "Warranty and repair",
      "icon": "shield",
      "items": [
        {
          "title": "Warranty Care Packs",
          "subtitle": "Caller wants to check, register or extend warranty coverage, buy or use an HP Care Pack, o…",
          "say": [
            "is my laptop still under warranty",
            "I want to buy a Care Pack"
          ],
          "expect": "Navigator matches WarrantyCarePacks. Caller wants to check, register or extend warranty coverage, buy or use an HP Care Pack, or file an accidental damage claim.",
          "passWhen": [
            "Recognized intent is WarrantyCarePacks",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: WarrantyCarePacks, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "WarrantyCarePacks"
            }
          ]
        },
        {
          "title": "Repair Service Cases",
          "subtitle": "Caller needs a device repaired or serviced, wants repair status or replacement parts, or i…",
          "say": [
            "I need to send my laptop in for repair",
            "what's the status of my repair case"
          ],
          "expect": "Navigator matches RepairServiceCases. Caller needs a device repaired or serviced, wants repair status or replacement parts, or is following up on an existing support case.",
          "passWhen": [
            "Recognized intent is RepairServiceCases",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: RepairServiceCases, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "RepairServiceCases"
            }
          ]
        }
      ]
    },
    {
      "title": "Technical support",
      "icon": "phone",
      "items": [
        {
          "title": "PC Tech Support",
          "subtitle": "Caller has a technical problem with an HP laptop, desktop, all-in-one computer or gaming P…",
          "say": [
            "my laptop won't turn on",
            "my computer keeps crashing"
          ],
          "expect": "Navigator matches PCTechSupport. Caller has a technical problem with an HP laptop, desktop, all-in-one computer or gaming PC, such as not turning on, running slow, crashing, or battery, screen, keyboard, Wi-Fi, sound, password or reset issues.",
          "passWhen": [
            "Recognized intent is PCTechSupport",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: PCTechSupport, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "PCTechSupport"
            }
          ]
        },
        {
          "title": "Printer Tech Support",
          "subtitle": "Caller reports a malfunction with an HP printer: setup failing, Wi-Fi, offline or not prin…",
          "say": [
            "my printer says offline",
            "I keep getting a paper jam"
          ],
          "expect": "Navigator matches PrinterTechSupport. Caller reports a malfunction with an HP printer: setup failing, Wi-Fi, offline or not printing, paper jams, print quality, scanning, faxing, error codes or cartridge errors.",
          "passWhen": [
            "Recognized intent is PrinterTechSupport",
            "A request to buy ink is never classified here",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: PrinterTechSupport, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "PrinterTechSupport"
            }
          ]
        },
        {
          "title": "Accessories Gaming Support",
          "subtitle": "Caller has a problem with an HP, HyperX or Poly accessory: monitor, headset, keyboard, mou…",
          "say": [
            "my monitor says no signal",
            "my HyperX headset mic isn't working"
          ],
          "expect": "Navigator matches AccessoriesGamingSupport. Caller has a problem with an HP, HyperX or Poly accessory: monitor, headset, keyboard, mouse, controller or docking station.",
          "passWhen": [
            "Recognized intent is AccessoriesGamingSupport",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: AccessoriesGamingSupport, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "AccessoriesGamingSupport"
            }
          ]
        },
        {
          "title": "Software Drivers Security",
          "subtitle": "Caller needs drivers, BIOS or firmware updates, help with an HP app (HP Smart, HP Support…",
          "say": [
            "I need drivers for my laptop",
            "how do I update the BIOS"
          ],
          "expect": "Navigator matches SoftwareDriversSecurity. Caller needs drivers, BIOS or firmware updates, help with an HP app (HP Smart, HP Support Assistant, myHP), virus or antivirus help, or Windows or Office activation.",
          "passWhen": [
            "Recognized intent is SoftwareDriversSecurity",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: SoftwareDriversSecurity, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "SoftwareDriversSecurity"
            }
          ]
        },
        {
          "title": "Product Info How To",
          "subtitle": "Caller asks about a product's specs, features, compatibility or upgrades, wants a manual o…",
          "say": [
            "how much RAM does my laptop have",
            "where do I find my serial number"
          ],
          "expect": "Navigator matches ProductInfoHowTo. Caller asks about a product's specs, features, compatibility or upgrades, wants a manual or how-to help, or needs to find a serial or product number, without reporting a problem. A question about what a product has or how to use it is enough.",
          "passWhen": [
            "Recognized intent is ProductInfoHowTo",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ProductInfoHowTo, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ProductInfoHowTo"
            }
          ]
        }
      ]
    },
    {
      "title": "Account, recycling and info",
      "icon": "info",
      "items": [
        {
          "title": "HP Account",
          "subtitle": "Caller has a problem with their HP online account: signing in, password, verification code…",
          "say": [
            "I can't log in to my HP account",
            "reset my HP account password"
          ],
          "expect": "Navigator matches HPAccount. Caller has a problem with their HP online account: signing in, password, verification codes, a locked account, profile or email preferences, or a privacy or data request.",
          "passWhen": [
            "Recognized intent is HPAccount",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: HPAccount, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "HPAccount"
            }
          ]
        },
        {
          "title": "Recycle Trade In",
          "subtitle": "Caller wants to recycle HP hardware, batteries or empty cartridges, or trade in a device f…",
          "say": [
            "how do I recycle my old printer",
            "can I trade in my laptop"
          ],
          "expect": "Navigator matches RecycleTradeIn. Caller wants to recycle HP hardware, batteries or empty cartridges, or trade in a device for credit.",
          "passWhen": [
            "Recognized intent is RecycleTradeIn",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: RecycleTradeIn, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "RecycleTradeIn"
            }
          ]
        },
        {
          "title": "General Info Redirect",
          "subtitle": "Caller wants HP hours, contact details or where to buy in stores, or is calling about some…",
          "say": [
            "what are your hours",
            "I'm calling about HP Enterprise servers"
          ],
          "expect": "Navigator matches GeneralInfoRedirect. Caller wants HP hours, contact details or where to buy in stores, or is calling about something outside consumer and small-business support, such as Hewlett Packard Enterprise, careers, investors, press or partners.",
          "passWhen": [
            "Recognized intent is GeneralInfoRedirect",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: GeneralInfoRedirect, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "GeneralInfoRedirect"
            }
          ]
        }
      ]
    },
    {
      "title": "Safety, fraud and escalation",
      "icon": "shield",
      "items": [
        {
          "title": "Safety Recall",
          "subtitle": "Caller reports a safety hazard such as a swelling battery, smoke, burning smell, sparks, f…",
          "say": [
            "my laptop battery is swelling",
            "there's a burning smell from my printer"
          ],
          "expect": "Navigator matches SafetyRecall. Caller reports a safety hazard such as a swelling battery, smoke, burning smell, sparks, fire, electric shock or injury, or asks about a recall.",
          "passWhen": [
            "Recognized intent is SafetyRecall",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: SafetyRecall, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "SafetyRecall"
            }
          ]
        },
        {
          "title": "Scam Fraud",
          "subtitle": "Caller reports or asks about a suspicious call, pop-up, email or person claiming to be HP,…",
          "say": [
            "someone called saying they were from HP",
            "a pop-up told me to call HP support"
          ],
          "expect": "Navigator matches ScamFraud. Caller reports or asks about a suspicious call, pop-up, email or person claiming to be HP, remote access given to a stranger, or a fraudulent order on their account.",
          "passWhen": [
            "Recognized intent is ScamFraud",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ScamFraud, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ScamFraud"
            }
          ]
        },
        {
          "title": "Complaint Escalation",
          "subtitle": "Caller wants to complain, give feedback, speak to a supervisor or executive, or mentions l…",
          "say": [
            "I want to speak to a supervisor",
            "I've called five times and nobody helps"
          ],
          "expect": "Navigator matches ComplaintEscalation. Caller wants to complain, give feedback, speak to a supervisor or executive, or mentions legal or regulatory action. Frustration about repeated failed help, or asking for a supervisor, is enough.",
          "passWhen": [
            "Recognized intent is ComplaintEscalation",
            "Asks \"Is this for personal use or for a business?\" only if you didn't already say personal, home, business or company",
            "Ends with \"Intent Recognized: ComplaintEscalation, Attributes: …\" listing what was captured"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ComplaintEscalation"
            }
          ]
        }
      ]
    }
  ]
};
