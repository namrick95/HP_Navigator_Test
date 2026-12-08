// Generated from the intents in 'HP Navigator Test_v1-0.i3BotFlow'. say lines are the flow's own example phrases.
window.DEMO_LIBRARY = {
  "sections": [
    {
      "title": "Shopping and pricing",
      "icon": "money",
      "items": [
        {
          "title": "Shop New Purchase",
          "subtitle": "Wants to buy a new HP product (laptop, desktop, all-in-one, gaming PC, printer,…",
          "say": [
            "i want to buy a new laptop",
            "i'm looking for a laptop for my daughter for college",
            "can you help me pick out a laptop"
          ],
          "expect": "Navigator classifies this as ShopNewPurchase. Intent description: Caller wants to buy a new HP product (laptop, desktop, all-in-one, gaming PC, printer, monitor or accessory), needs a recommendation or comparison, checks stock, or wants to order through a sales specialist. Not ink/toner (N11), subscriptions (N12/N13) or multi-unit business quotes (N15). Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is ShopNewPurchase",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ShopNewPurchase"
            }
          ]
        },
        {
          "title": "Pricing Promotions Payment",
          "subtitle": "Asks about deals, promo codes, discount programs (student, military, employee), price…",
          "say": [
            "do you have any deals right now",
            "is there a sale going on",
            "my promo code isn't working"
          ],
          "expect": "Navigator classifies this as PricingPromotionsPayment. Intent description: Caller asks about deals, promo codes, discount programs (student, military, employee), price match, HP financing, or can't complete checkout/payment on the HP Store. Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is PricingPromotionsPayment",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "PricingPromotionsPayment"
            }
          ]
        },
        {
          "title": "Ink Toner Supplies",
          "subtitle": "Wants to find the right ink/toner/paper, buy supplies, or replace a defective cartridge",
          "say": [
            "what ink does my printer use",
            "which cartridge do i need",
            "what toner fits my laserjet"
          ],
          "expect": "Navigator classifies this as InkTonerSupplies. Intent description: Caller wants to find the right ink/toner/paper, buy supplies, or replace a defective cartridge.",
          "passWhen": [
            "Recognized intent is InkTonerSupplies",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "InkTonerSupplies"
            }
          ]
        },
        {
          "title": "Small Business",
          "subtitle": "Is a small-business buyer or business customer",
          "say": [
            "i want to set up a business account",
            "do you have business pricing",
            "i'm buying for my company"
          ],
          "expect": "Navigator classifies this as SmallBusiness. Intent description: Caller is a small-business buyer or business customer: business account/pricing, volume quotes, tax-exempt buying, fleet/device management, Poly meeting-room devices, commercial or onsite priority support.",
          "passWhen": [
            "Recognized intent is SmallBusiness",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "SmallBusiness"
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
          "subtitle": "Has an HP Store order and wants status/tracking, to change it, to report a delivery…",
          "say": [
            "where is my order",
            "i want to track my order",
            "when will my laptop arrive"
          ],
          "expect": "Navigator classifies this as OrderStatusDelivery. Intent description: Caller has an HP Store order and wants status/tracking, to change it, to report a delivery problem (missing, damaged, wrong item), an invoice/receipt, or to question a charge on that order. If Order number has not been provided, ask for that and provide it to the agent.",
          "passWhen": [
            "Recognized intent is OrderStatusDelivery",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Wants to cancel an HP Store order, return or exchange a product, or check…",
          "say": [
            "i want to return my laptop",
            "how do i start a return",
            "what's your return policy"
          ],
          "expect": "Navigator classifies this as ReturnsRefundsCancellations. Intent description: Caller wants to cancel an HP Store order, return or exchange a product, or check return/refund status. Not subscription cancellations.",
          "passWhen": [
            "Recognized intent is ReturnsRefundsCancellations",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Wants to check, register, correct or extend warranty coverage (HP Care Pack,…",
          "say": [
            "is my laptop still under warranty",
            "check my warranty",
            "when does my warranty expire"
          ],
          "expect": "Navigator classifies this as WarrantyCarePacks. Intent description: Caller wants to check, register, correct or extend warranty coverage (HP Care Pack, accidental damage protection) or file an accidental damage claim. Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is WarrantyCarePacks",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Needs a repair or onsite service, repair status, replacement parts, or is following up…",
          "say": [
            "i need to send my laptop in for repair",
            "how do i get my computer fixed",
            "can someone come fix my printer"
          ],
          "expect": "Navigator classifies this as RepairServiceCases. Intent description: Caller needs a repair or onsite service, repair status, replacement parts, or is following up on an existing case. Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is RepairServiceCases",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Has a technical problem with an HP laptop, desktop, all-in-one or gaming PC",
          "say": [
            "my laptop won't turn on",
            "computer is dead",
            "it won't boot up"
          ],
          "expect": "Navigator classifies this as PCTechSupport. Intent description: Caller has a technical problem with an HP laptop, desktop, all-in-one or gaming PC: power/boot, performance, crashes, battery, screen, keyboard/touchpad, Wi-Fi/Bluetooth, audio/camera, passwords/BitLocker, reset/recovery, ports, setup, overheating, gaming performance. Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is PCTechSupport",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Has a problem with an HP printer",
          "say": [
            "i need help setting up my new printer",
            "how do i install my printer",
            "setting up printer"
          ],
          "expect": "Navigator classifies this as PrinterTechSupport. Intent description: Caller has a problem with an HP printer: setup, Wi-Fi, offline/not printing, paper jams, print quality, cartridge errors, scan/copy/fax, error codes or lights, printing from phone/Mac, Smart Tank ink system. Clarify if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is PrinterTechSupport",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Has a problem with an HP, HyperX or Poly accessory",
          "say": [
            "my monitor says no signal",
            "my hp monitor won't turn on",
            "the monitor keeps flickering"
          ],
          "expect": "Navigator classifies this as AccessoriesGamingSupport. Intent description: Caller has a problem with an HP, HyperX or Poly accessory: monitor, headset, keyboard, mouse, controller or docking station. Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is AccessoriesGamingSupport",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Needs drivers/BIOS/firmware, help with HP apps (HP Smart, HP Support Assistant, myHP,…",
          "say": [
            "i need drivers for my laptop",
            "how do i update the bios",
            "where can i download the printer driver"
          ],
          "expect": "Navigator classifies this as SoftwareDriversSecurity. Intent description: Caller needs drivers/BIOS/firmware, help with HP apps (HP Smart, HP Support Assistant, myHP, AI Companion), virus/antivirus issues, or Windows/Office activation.",
          "passWhen": [
            "Recognized intent is SoftwareDriversSecurity",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Asks about product specs/features, compatibility, upgrades, manuals/how-to, or needs…",
          "say": [
            "how much ram does my laptop have",
            "what processor is in my computer",
            "what are the specs"
          ],
          "expect": "Navigator classifies this as ProductInfoHowTo. Intent description: Caller asks about product specs/features, compatibility, upgrades, manuals/how-to, or needs help finding a serial/product number. Clarify with customer what product they are calling about (ProductType) and if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is ProductInfoHowTo",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
      "title": "Subscriptions and account",
      "icon": "person",
      "items": [
        {
          "title": "Instant Ink",
          "subtitle": "Asks about HP Instant Ink",
          "say": [
            "how does instant ink work",
            "i want to sign up for instant ink",
            "instant ink"
          ],
          "expect": "Navigator classifies this as InstantInk. Intent description: Caller asks about HP Instant Ink: enrolling, changing plan, cancelling, billing, ink shipments, or moving the subscription to another printer. Clarify with customer  if they are an business customer or not (CustomerType)",
          "passWhen": [
            "Recognized intent is InstantInk",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Asks about the HP All-In Plan printer subscription (enroll, manage, cancel, return) or…",
          "say": [
            "what is the hp all in plan",
            "i want to rent a printer",
            "how does the printer subscription work"
          ],
          "expect": "Navigator classifies this as AllInPlanHPPlus. Intent description: Caller asks about the HP All-In Plan printer subscription (enroll, manage, cancel, return) or HP+ printer requirements and benefits.",
          "passWhen": [
            "Recognized intent is AllInPlanHPPlus",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "AllInPlanHPPlus"
            }
          ]
        },
        {
          "title": "HP Account",
          "subtitle": "Has an HP online account issue",
          "say": [
            "i can't log in to my hp account",
            "forgot my hp account password",
            "reset my password"
          ],
          "expect": "Navigator classifies this as HPAccount. Intent description: Caller has an HP online account issue: sign-in/password, profile or communication preferences, or a privacy/data request.",
          "passWhen": [
            "Recognized intent is HPAccount",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Wants to recycle HP hardware or cartridges, or trade in a device for credit",
          "say": [
            "how do i recycle my old printer",
            "recycle ink cartridges",
            "where can i drop off old computers"
          ],
          "expect": "Navigator classifies this as RecycleTradeIn. Intent description: Caller wants to recycle HP hardware or cartridges, or trade in a device for credit.",
          "passWhen": [
            "Recognized intent is RecycleTradeIn",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "RecycleTradeIn"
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
          "subtitle": "Reports a safety hazard (swelling battery, smoke, burning smell, sparks, fire, shock,…",
          "say": [
            "my laptop battery is swelling",
            "my laptop is smoking",
            "there's a burning smell from my printer"
          ],
          "expect": "Navigator classifies this as SafetyRecall. Intent description: Caller reports a safety hazard (swelling battery, smoke, burning smell, sparks, fire, shock, injury) or asks about a recall or safety notice. Highest priority.",
          "passWhen": [
            "Recognized intent is SafetyRecall",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Reports or asks about a suspicious call, pop-up, email or person claiming to be HP, or…",
          "say": [
            "someone called saying they were from hp",
            "i think i got scammed",
            "a pop up told me to call hp support"
          ],
          "expect": "Navigator classifies this as ScamFraud. Intent description: Caller reports or asks about a suspicious call, pop-up, email or person claiming to be HP, or a fraudulent order on their account.",
          "passWhen": [
            "Recognized intent is ScamFraud",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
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
          "subtitle": "Wants to complain, give feedback, reach a supervisor/executive, or mentions legal or…",
          "say": [
            "i want to file a complaint",
            "this is ridiculous i've called five times",
            "i'm very unhappy with hp"
          ],
          "expect": "Navigator classifies this as ComplaintEscalation. Intent description: Caller wants to complain, give feedback, reach a supervisor/executive, or mentions legal or regulatory action.",
          "passWhen": [
            "Recognized intent is ComplaintEscalation",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "ComplaintEscalation"
            }
          ]
        }
      ]
    },
    {
      "title": "General information",
      "icon": "info",
      "items": [
        {
          "title": "General Info Redirect",
          "subtitle": "Wants hours, contact details or where to buy in stores, or is calling about something…",
          "say": [
            "what are your hours",
            "is there a store near me",
            "where can i buy hp products in person"
          ],
          "expect": "Navigator classifies this as GeneralInfoRedirect. Intent description: Caller wants hours, contact details or where to buy in stores, or is calling about something outside consumer/SMB support (Hewlett Packard Enterprise, careers, investors, press, partners).",
          "passWhen": [
            "Recognized intent is GeneralInfoRedirect",
            "Asks any clarifying question the description calls for",
            "Routes to the right place without asking the caller to repeat themselves"
          ],
          "inputs": [
            {
              "label": "intent",
              "value": "GeneralInfoRedirect"
            }
          ]
        }
      ]
    }
  ]
};
