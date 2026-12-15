export interface ServiceCategory {
  id: string;
  index: string;
  tag: string;
  name: string;
  isPlaceholderCategory: boolean;
  summary: string;
  editorialLead: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string[];
  enquiryCategoryValue: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Corporate Events" | "Private Celebrations" | "Event Production";
  isDemoContent: boolean;
  location: string;
  formatLabel: string;
  aspect: "landscape" | "portrait" | "wide";
  image: string;
  imageAlt: string;
  shortDescription: string;
  productionNotes: string[];
}

export interface ApproachStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  outputLabel: string;
}

export interface PositioningPillar {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface ReviewSlot {
  id: string;
  status: "provisional-summary" | "placeholder-slot";
  label: string;
  headline: string;
  body: string;
  meta: string;
}

export const SITE_CONFIG = {
  brand: {
    name: "AG Infinity",
    fullName: "AG Infinity Event Management",
    shortMark: "AG∞",
    tagline: "Thoughtfully planned. Professionally managed. Beautifully executed.",
    locationShort: "Kannankurichi, Salem",
    locationFull: "Kannankurichi, Salem, Tamil Nadu, India",
    regionKeywords: [
      "Event Management in Salem",
      "Event Planners in Salem",
      "Corporate Event Management Salem",
      "Event Organizers in Salem",
    ],
    // Placeholder URL until official custom domain is confirmed
    siteUrl: "https://aginfinityevents.example",
  },
  contact: {
    isPlaceholder: true,
    phoneDisplay: "+91 [00000 00000]",
    phoneHref: "tel:+910000000000",
    whatsappNumberRaw: "910000000000",
    whatsappDisplay: "+91 [00000 00000]",
    emailDisplay: "enquiries@aginfinityevents.example",
    emailHref: "mailto:enquiries@aginfinityevents.example",
    streetAddressPlaceholder: "[Building / Street Name Placeholder], Kannankurichi Main Road, Salem – 636008, Tamil Nadu, India",
    officeHoursPlaceholder: "Mon – Sat, 09:30 AM – 07:00 PM IST (Placeholder Hours)",
    mapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=Kannankurichi+Salem+Tamil+Nadu+India",
    socialLinks: [
      { label: "Instagram", href: "#contact", note: "Handle placeholder" },
      { label: "LinkedIn", href: "#contact", note: "Profile placeholder" },
      { label: "YouTube", href: "#contact", note: "Channel placeholder" },
    ],
  },
  hero: {
    eyebrow: "Kannankurichi, Salem • Event Planning & Management",
    headlineLine1: "Every Event.",
    headlineLine2: "An Experience Beyond Expectations.",
    supportingCopy: "Thoughtfully planned. Professionally managed. Beautifully executed.",
    primaryCta: "Explore Our Expertise",
    secondaryCta: "Plan Your Event",
    image: "/images/hero-gala.jpg",
    imageAlt:
      "Contemporary South Indian corporate gala ballroom with carved dark granite pillars, Burma teakwood coffered ceiling, ivory linen tables, brass uruli bowls, and jasmine floral runners",
  },
  about: {
    sectionLabel: "01 / Company Profile",
    statement: "More Than Event Planning. We Create Experiences That Bring People Together.",
    leadParagraph:
      "Based in Kannankurichi, Salem, AG Infinity Event Management partners with corporate teams, business owners, and private hosts to bring clarity, structure, and refined visual presentation to milestone gatherings.",
    bodyParagraph:
      "From early concept structuring to on-site floor coordination, our focus is disciplined planning, attentive vendor orchestration, and bespoke event environments tailored to the purpose of each occasion.",
    image: "/images/about-studio.jpg",
    imageAlt:
      "South Indian luxury event table detail featuring a hammered brass uruli bowl with lotus buds and mogra jasmine garlands, raw linen napkins, and brushed brass flatware against carved stone and teakwood",
    editableDetails: [
      { label: "Location", value: "Kannankurichi, Salem, Tamil Nadu", status: "Confirmed" },
      { label: "Founded / Heritage", value: "[Editable Placeholder — Founding Year]", status: "Placeholder" },
      { label: "Leadership & Team", value: "[Editable Placeholder — Principal & Core Team]", status: "Placeholder" },
      { label: "Primary Focus", value: "Corporate & Curated Private Events", status: "Positioning" },
    ],
  },
  servicesIntro: {
    sectionLabel: "02 / Services & Expertise",
    heading: "Structured Capabilities. Bespoke Presentation.",
    note: "Editable Service Architecture — Categories below serve as structured placeholders awaiting confirmed service catalog approval.",
  },
  services: [
    {
      id: "corporate-events",
      index: "01",
      tag: "[Placeholder Category]",
      name: "Corporate Events",
      isPlaceholderCategory: true,
      summary:
        "End-to-end planning frameworks for leadership summits, annual townhalls, executive hospitality, and employee engagement gatherings.",
      editorialLead:
        "Designed for HR leaders and administration teams who require dependable timelines, clear vendor accountability, and polished brand presentation.",
      image: "/images/service-corporate.jpg",
      imageAlt:
        "Contemporary corporate auditorium with charcoal acoustic walls, minimalist stage, and warm architectural lighting",
      deliverables: [
        "[Placeholder] Conference & Keynote Stage Coordination",
        "[Placeholder] Annual Day & Employee Engagement Programming",
        "[Placeholder] Executive Hospitality & Protocol Support",
        "[Placeholder] Run-of-Show Scheduling & Floor Supervision",
      ],
      idealFor: ["HR & Admin Teams", "Corporate Leadership", "Business Conferences"],
      enquiryCategoryValue: "Corporate Events",
    },
    {
      id: "private-celebrations",
      index: "02",
      tag: "[Placeholder Category]",
      name: "Private Celebrations",
      isPlaceholderCategory: true,
      summary:
        "Thoughtfully curated personal milestones, family receptions, and intimate social gatherings crafted with refined hospitality.",
      editorialLead:
        "Balanced spatial styling, warm guest flow, and coordinated vendor scheduling so hosts remain fully present with their guests.",
      image: "/images/portfolio-garden.jpg",
      imageAlt:
        "South Indian private evening courtyard reception with carved stone Chettinad pillars, ivory canopy drapes, glowing kuthuvilakku oil lamps, and tropical greenery",
      deliverables: [
        "[Placeholder] Milestone Receptions & Family Gatherings",
        "[Placeholder] Spatial Styling & Floral Direction",
        "[Placeholder] Guest Reception & Hospitality Coordination",
        "[Placeholder] Curated Evening Ambience & Lighting",
      ],
      idealFor: ["Milestone Celebrations", "Private Hosts", "Curated Receptions"],
      enquiryCategoryValue: "Private Celebrations",
    },
    {
      id: "event-production",
      index: "03",
      tag: "[Placeholder Category]",
      name: "Event Production",
      isPlaceholderCategory: true,
      summary:
        "Technical staging, architectural lighting, acoustic clarity, and spatial build coordination engineered for visual impact.",
      editorialLead:
        "Precision technical execution connecting stage architecture, audio-visual cueing, and atmospheric lighting into one cohesive environment.",
      image: "/images/service-production.jpg",
      imageAlt:
        "Architectural stage lighting beams in warm champagne gold cutting through a dark atmospheric event hall",
      deliverables: [
        "[Placeholder] Stage Design & Architectural Fabrication",
        "[Placeholder] Atmospheric Lighting & Sound Engineering",
        "[Placeholder] AV Presentation & Cue Management",
        "[Placeholder] Venue Layout & Technical Blueprinting",
      ],
      idealFor: ["Brand Launches", "Award Evenings", "Stage Productions"],
      enquiryCategoryValue: "Event Production",
    },
    {
      id: "other-verified-services",
      index: "04",
      tag: "[Placeholder Category]",
      name: "Other Verified Services",
      isPlaceholderCategory: true,
      summary:
        "Modular event support slot reserved for additional verified AG Infinity offerings, specialized rentals, or turnkey coordination.",
      editorialLead:
        "Structured for seamless expansion — new verified capabilities can be published directly from the centralized data configuration.",
      image: "/images/service-bespoke.jpg",
      imageAlt:
        "Luxury hospitality lounge featuring travertine pedestals, warm bronze lamps, and charcoal velvet seating",
      deliverables: [
        "[Placeholder] Custom Vendor Sourcing & Management",
        "[Placeholder] Brand Experience Zones & Lounges",
        "[Placeholder] On-Site Logistics & Guest Desk",
        "[Placeholder] Additional Confirmed Services (Editable)",
      ],
      idealFor: ["Custom Briefs", "Brand Activations", "Turnkey Support"],
      enquiryCategoryValue: "Other Verified Services",
    },
  ] satisfies ServiceCategory[],
  whyAgInfinity: {
    sectionLabel: "03 / Why AG Infinity",
    heading: "Built Around Confidence, Precision & Calm Execution.",
    subtext:
      "Proposed positioning pillars reflecting how an organization should experience working with a dedicated event partner.",
    pillars: [
      {
        index: "01",
        title: "Organized Event Planning",
        description:
          "Structured timelines, milestone checklists, and clear pre-event documentation so stakeholders always know what happens next.",
        detail: "Structured Briefs & Schedules",
      },
      {
        index: "02",
        title: "Professional Coordination",
        description:
          "Single-point accountability aligning venues, technical crews, hospitality partners, and internal corporate teams.",
        detail: "Unified Stakeholder Liaison",
      },
      {
        index: "03",
        title: "Customized Experiences",
        description:
          "Every gathering is shaped around your audience, brand tone, and practical venue realities rather than rigid templates.",
        detail: "Tailored Concept Direction",
      },
      {
        index: "04",
        title: "Attention to Detail",
        description:
          "From acoustic balance and lighting warmth to seating sightlines and welcome desk pacing, small refinements define the room.",
        detail: "Craft-Focused Standards",
      },
      {
        index: "05",
        title: "Reliable Execution",
        description:
          "Calm floor supervision, contingency readiness, and disciplined cue management from setup through final wrap.",
        detail: "On-Site Floor Leadership",
      },
      {
        index: "06",
        title: "End-to-End Event Support",
        description:
          "Seamless continuity from initial discovery and spatial planning to live execution and post-event closure.",
        detail: "Concept-to-Delivery Partner",
      },
    ] satisfies PositioningPillar[],
  },
  portfolio: {
    sectionLabel: "04 / Our Work (Demo Portfolio)",
    heading: "Visual Studies in Atmosphere & Execution.",
    disclaimer:
      "Demo Content & Placeholder Photography — Visual references below illustrate target production quality and are ready to be replaced with verified AG Infinity project photography.",
    items: [
      {
        id: "demo-leadership-summit",
        title: "Executive Leadership Gala",
        category: "Corporate Events",
        isDemoContent: true,
        location: "Salem Region (Demo Concept)",
        formatLabel: "Demo Case Study • 01",
        aspect: "wide",
        image: "/images/hero-gala.jpg",
        imageAlt:
          "Demo concept photography of a contemporary South Indian corporate gala hall with granite pillars, teakwood ceiling, brass uruli accents, and warm stage illumination",
        shortDescription:
          "Illustrative corporate gala layout combining South Indian architectural warmth, disciplined table geometry, and champagne stage lighting.",
        productionNotes: [
          "Demo Concept — Replace with confirmed client photograph",
          "Focus: Keynote sightlines, brass & floral table styling, subtle stage illumination",
          "Estimated format: Corporate leadership & stakeholder gathering",
        ],
      },
      {
        id: "demo-awards-gala",
        title: "Heritage Brass & Jasmine Table Study",
        category: "Private Celebrations",
        isDemoContent: true,
        location: "Tamil Nadu (Demo Concept)",
        formatLabel: "Demo Case Study • 02",
        aspect: "portrait",
        image: "/images/about-studio.jpg",
        imageAlt:
          "Demo concept photography of a South Indian luxury dining table with a hammered brass uruli, white lotus buds, mogra jasmine garlands, and warm golden light",
        shortDescription:
          "Illustrative South Indian dining and hospitality styling pairing hammered brass uruli florals with dark stoneware and raw ivory linen.",
        productionNotes: [
          "Demo Concept — Replace with confirmed client photograph",
          "Focus: Tactile linen & brass curation, local mogra jasmine & lotus florals",
          "Estimated format: VIP executive dining or milestone hospitality",
        ],
      },
      {
        id: "demo-courtyard-reception",
        title: "Chettinad Courtyard Evening",
        category: "Private Celebrations",
        isDemoContent: true,
        location: "Salem Region (Demo Concept)",
        formatLabel: "Demo Case Study • 03",
        aspect: "landscape",
        image: "/images/portfolio-garden.jpg",
        imageAlt:
          "Demo concept photography of a South Indian dusk courtyard celebration with granite pillars, ivory canopy drapes, brass kuthuvilakku lamps, and greenery",
        shortDescription:
          "Illustrative open-air South Indian gathering blending granite courtyard architecture, ivory drapes, kuthuvilakku lamps, and botanical balance.",
        productionNotes: [
          "Demo Concept — Replace with confirmed client photograph",
          "Focus: Dusk lighting transition, weather-conscious canopy framing, guest flow",
          "Estimated format: Private milestone celebration & evening hospitality",
        ],
      },
      {
        id: "demo-technical-stage",
        title: "Architectural Stage & Lighting Study",
        category: "Event Production",
        isDemoContent: true,
        location: "Indoor Venue (Demo Concept)",
        formatLabel: "Demo Case Study • 04",
        aspect: "landscape",
        image: "/images/service-production.jpg",
        imageAlt:
          "Demo concept photography of precision architectural lighting beams over a minimalist dark stage",
        shortDescription:
          "Illustrative technical production study demonstrating clean overhead truss geometry and warm champagne atmospheric beams.",
        productionNotes: [
          "Demo Concept — Replace with confirmed production photograph",
          "Focus: Beam angles, clean rigging concealment, warm color temperature",
          "Estimated format: Product reveal, annual celebration, or keynote stage",
        ],
      },
      {
        id: "demo-pavilion-celebration",
        title: "Executive Round-Table Reception",
        category: "Corporate Events",
        isDemoContent: true,
        location: "Salem Region (Demo Concept)",
        formatLabel: "Demo Case Study • 05",
        aspect: "portrait",
        image: "/images/corporate-feature.jpg",
        imageAlt:
          "Demo concept photography of an executive corporate hospitality reception with warm limestone walls, dark bronze pillars, and linen round tables",
        shortDescription:
          "Illustrative executive dinner and stakeholder reception balancing acoustic privacy, warm limestone architecture, and disciplined table service.",
        productionNotes: [
          "Demo Concept — Replace with confirmed client photograph",
          "Focus: Proportionate table spacing, acoustic warmth, floral composition",
          "Estimated format: Corporate stakeholder dining & executive hosting",
        ],
      },
      {
        id: "demo-hospitality-lounge",
        title: "Executive Hospitality Lounge",
        category: "Event Production",
        isDemoContent: true,
        location: "Corporate Venue (Demo Concept)",
        formatLabel: "Demo Case Study • 06",
        aspect: "landscape",
        image: "/images/service-bespoke.jpg",
        imageAlt:
          "Demo concept photography of an executive hospitality lounge with stone pedestals, bronze lamps, and velvet seating",
        shortDescription:
          "Illustrative VIP and speaker lounge architecture crafted with stone, brushed bronze, and muted charcoal seating.",
        productionNotes: [
          "Demo Concept — Replace with confirmed production photograph",
          "Focus: Quiet acoustic retreat, tactile materials, speaker readiness zone",
          "Estimated format: Corporate VIP lounge or brand showcase reception",
        ],
      },
    ] satisfies PortfolioItem[],
  },
  approach: {
    sectionLabel: "05 / Our Approach",
    heading: "A Disciplined Five-Stage Production Workflow.",
    subtext:
      "Every event moves through a transparent operational rhythm designed to eliminate guesswork for corporate and private organizers.",
    stages: [
      {
        step: "01",
        title: "Understand",
        subtitle: "Discovery & Brief Alignment",
        description:
          "Understand the client's requirements, audience profile, venue parameters, and overarching objectives before proposing solutions.",
        outputLabel: "Event Brief & Scope Clarity",
      },
      {
        step: "02",
        title: "Conceptualize",
        subtitle: "Experience & Spatial Direction",
        description:
          "Develop the event concept, guest journey, aesthetic direction, and high-level execution plan aligned with your occasion.",
        outputLabel: "Concept & Visual Framework",
      },
      {
        step: "03",
        title: "Plan",
        subtitle: "Logistics & Resource Mapping",
        description:
          "Coordinate event requirements, vendor deliverables, technical blueprints, and minute-by-minute schedules with clarity.",
        outputLabel: "Master Run-of-Show & Matrix",
      },
      {
        step: "04",
        title: "Execute",
        subtitle: "On-Site Production & Direction",
        description:
          "Manage live event execution, stage cueing, hospitality flow, and vendor coordination on the ground with calm precision.",
        outputLabel: "Live Floor Supervision",
      },
      {
        step: "05",
        title: "Deliver",
        subtitle: "Seamless Completion & Wrap",
        description:
          "Focus on a smooth guest experience from opening welcome to final closing, ensuring clean teardown and successful completion.",
        outputLabel: "Completed Experience & Review",
      },
    ] satisfies ApproachStage[],
  },
  corporate: {
    sectionLabel: "06 / Corporate Event Solutions",
    headline: "Your Corporate Events Deserve Seamless Execution.",
    subheadline:
      "Built for HR managers, administration teams, and leadership seeking a dependable local execution partner in Salem and across Tamil Nadu.",
    description:
      "Corporate gatherings reflect directly on organizational culture. Whether hosting leadership, recognizing teams, or welcoming business partners, having a structured event partner removes operational friction from your internal teams.",
    ctaLabel: "Discuss Your Corporate Event",
    image: "/images/corporate-feature.jpg",
    imageAlt:
      "Refined corporate executive reception and round-table hospitality setup with warm architectural lighting",
    illustrativeRequirements: [
      {
        title: "Corporate Gatherings",
        note: "Illustrative Requirement — Quarterly mixers, leadership dinners & stakeholder meets",
      },
      {
        title: "Business Celebrations",
        note: "Illustrative Requirement — Company milestones, facility openings & partner evenings",
      },
      {
        title: "Employee Engagement Events",
        note: "Illustrative Requirement — Team offsites, culture days & appreciation programs",
      },
      {
        title: "Conferences & Meetings",
        note: "Illustrative Requirement — Executive seminars, dealer meets & panel stages",
      },
      {
        title: "Annual Celebrations",
        note: "Illustrative Requirement — Annual day productions, recognition galas & awards",
      },
      {
        title: "Brand & Business Events",
        note: "Illustrative Requirement — Product showcases, curated lounges & hospitality suites",
      },
    ],
  },
  testimonials: {
    sectionLabel: "07 / Reputation & Social Proof",
    heading: "Measured Trust. Verified Before Publication.",
    provisionalRating: "5.0",
    provisionalReviewCount: 21,
    provisionalNote:
      "Supplied business information indicates a 5.0-star Google rating across 21 reviews. Marked provisional pending final owner verification and live review attribution.",
    slots: [
      {
        id: "provisional-google",
        status: "provisional-summary",
        label: "Provisional Google Rating Summary",
        headline: "5.0 / 5.0 Stars — 21 Google Reviews (Provisional)",
        body: "This section is configured to showcase verified Google client reviews once exported and approved for publication by AG Infinity Event Management. No review quotes or client identities are fabricated in this preview.",
        meta: "Status: Pending Verification • Source: Google Business Profile (Provisional)",
      },
      {
        id: "slot-corporate-1",
        status: "placeholder-slot",
        label: "Verified Client Review Slot 01",
        headline: "[Awaiting Verified Corporate Client Quote]",
        body: "Reserved for a verified testimonial from an HR manager, administration lead, or corporate organizer detailing coordination, communication, and on-site execution quality.",
        meta: "[Placeholder — Client Name, Designation & Organization Pending Approval]",
      },
      {
        id: "slot-private-2",
        status: "placeholder-slot",
        label: "Verified Client Review Slot 02",
        headline: "[Awaiting Verified Event Host Quote]",
        body: "Reserved for a verified client review highlighting guest hospitality, spatial styling, and end-to-end event delivery from AG Infinity Event Management.",
        meta: "[Placeholder — Event Host Name & Occasion Category Pending Approval]",
      },
    ] satisfies ReviewSlot[],
  },
  brochure: {
    sectionLabel: "08 / Company Profile & Brochure",
    headline: "Discover What We Can Create Together.",
    description:
      "Preview our digital company profile or download the placeholder PDF brochure to share AG Infinity's capabilities, workflow, and enquiry details with your leadership or procurement team.",
    downloadPath: "/brochure/ag-infinity-company-profile-demo.pdf",
    downloadFilename: "AG-Infinity-Event-Management-Profile-Demo.pdf",
    badge: "Placeholder Demo PDF • Ready for Brand Replacement",
    pages: [
      {
        tab: "01. Overview",
        title: "AG Infinity Event Management",
        subtitle: "Kannankurichi, Salem, Tamil Nadu • Digital Profile Preview",
        bullets: [
          "Positioning: Thoughtfully planned. Professionally managed. Beautifully executed.",
          "Primary Audience: Corporate companies, HR managers, administration teams, business owners, and private event hosts.",
          "Approach: Five-stage workflow covering Understand, Conceptualize, Plan, Execute, and Deliver.",
          "Note: Unknown heritage metrics and team figures remain editable placeholders until confirmed.",
        ],
      },
      {
        tab: "02. Capabilities",
        title: "Structured Service Architecture",
        subtitle: "Modular Categories (Placeholder Structure)",
        bullets: [
          "[Placeholder] Corporate Events — Summits, annual celebrations, employee engagement & conferences.",
          "[Placeholder] Private Celebrations — Milestone receptions, spatial styling & guest hospitality.",
          "[Placeholder] Event Production — Staging, architectural lighting, AV cueing & venue layouts.",
          "[Placeholder] Other Verified Services — Customizable slot for confirmed specialized offerings.",
        ],
      },
      {
        tab: "03. Connect",
        title: "Project Consultation & Enquiries",
        subtitle: "Kannankurichi, Salem • Placeholder Contact Directory",
        bullets: [
          "Location: Kannankurichi, Salem, Tamil Nadu, India",
          "Phone / WhatsApp: +91 [00000 00000] (Editable Placeholder)",
          "Email: enquiries@aginfinityevents.example (Editable Placeholder)",
          "Use the multi-step Event Enquiry wizard on this site to prepare a structured quotation brief.",
        ],
      },
    ],
  },
  enquiry: {
    sectionLabel: "09 / Request a Quotation",
    heading: "Plan Your Event With Clarity.",
    subtext:
      "Complete this three-step brief to structure your event requirements. For this frontend preview, no details are sent to a server — you can review a summary, copy it, or send it directly via WhatsApp.",
    categories: [
      "Corporate Events",
      "Private Celebrations",
      "Event Production",
      "Other Verified Services",
    ],
    supportOptions: [
      "End-to-End Event Planning",
      "Stage, Lighting & Technical Production",
      "Spatial Styling & Floral Direction",
      "Corporate Hospitality & Guest Flow",
      "Vendor & Schedule Coordination",
      "Venue Layout & Consultation",
    ],
    budgetRanges: [
      "Prefer to discuss during consultation",
      "Under ₹2,50,000 (Indicative)",
      "₹2,50,000 – ₹7,50,000 (Indicative)",
      "₹7,50,000 – ₹15,00,000 (Indicative)",
      "₹15,00,000+ (Indicative)",
    ],
  },
} as const;
