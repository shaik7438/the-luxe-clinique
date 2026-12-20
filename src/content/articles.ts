import type { ModuleId } from "./treatments";

export interface Article {
  slug: string;
  title: string;
  description: string;
  module?: ModuleId;
  related: string[];
  updated: string;
  /** Only verified people may be named. Null until the clinic supplies an approved reviewer. */
  reviewer: null | { name: string; credentials: string };
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
}

export const articles: Article[] = [
  {
    slug: "how-laser-hair-reduction-works",
    title: "How laser hair reduction works",
    description: "The principle behind laser hair reduction, why results differ between people, and why several sessions are usually needed.",
    module: "laser",
    related: ["laser-hair-reduction"],
    updated: "2026-10-16",
    reviewer: null,
    sections: [
      {
        heading: "The basic principle",
        paragraphs: [
          "Laser hair reduction relies on a principle called selective photothermolysis: light of a particular wavelength is absorbed by a particular target — here, the pigment melanin in the hair — and converted into heat.",
          "When enough heat reaches the hair follicle, it can reduce the follicle's ability to grow a new hair. Surrounding skin is protected by cooling and by settings chosen for the person's skin type.",
        ],
      },
      {
        heading: "Why results vary",
        list: [
          "Hair colour: dark hair contains more melanin and usually responds better than blonde, red, grey or white hair.",
          "Skin type: skin pigment also absorbs light, so settings need to be adjusted for darker skin types to reduce risk.",
          "Hormones: conditions such as PCOS can stimulate new hair growth and may need medical management alongside treatment.",
          "Area treated and hair thickness.",
        ],
      },
      {
        heading: "Why several sessions are needed",
        paragraphs: [
          "Each follicle cycles through phases of growth (anagen), transition (catagen) and rest (telogen). Laser energy affects follicles in the growth phase most effectively, and at any one time only a proportion of follicles are in that phase. Spacing sessions over weeks allows more follicles to be treated during growth.",
        ],
      },
      {
        heading: "Realistic expectations",
        paragraphs: [
          "The aim is a long-term reduction in hair, not guaranteed permanent removal. Some regrowth is common, and maintenance sessions may be suggested. Your clinician will explain likely benefits, risks such as burns or pigment change, and alternatives.",
        ],
      },
    ],
  },
  {
    slug: "understanding-pigmentation",
    title: "Understanding pigmentation",
    description: "What causes pigmentation and melasma, why it behaves differently in Indian skin, and why assessment matters before choosing peels, lasers or skincare.",
    module: "pigment",
    related: ["chemical-peels", "laser-toning", "cosmelan-peel", "photofacial"],
    updated: "2026-10-16",
    reviewer: null,
    sections: [
      {
        heading: "What causes pigmentation?",
        paragraphs: [
          "Skin colour comes from melanin, produced by cells called melanocytes. Sun exposure, hormonal changes, inflammation (for example after acne), some medicines and genetics can all increase melanin in certain areas.",
        ],
      },
      {
        heading: "Common types",
        list: [
          "Sun-related spots (solar lentigines).",
          "Melasma — often symmetrical patches linked with hormones and sun, and prone to recurrence.",
          "Post-inflammatory hyperpigmentation — marks left after acne, injury or irritation.",
          "Other conditions that need medical diagnosis, including changes in moles.",
        ],
      },
      {
        heading: "Why depth matters",
        paragraphs: [
          "Pigment near the surface (epidermal) often responds more readily than pigment deeper in the dermis. Many people have a mixture. Some treatments that generate heat can worsen certain pigmentation, particularly melasma and in darker skin types.",
        ],
      },
      {
        heading: "Sun protection is part of every plan",
        paragraphs: [
          "Daily broad-spectrum sunscreen, shade and protective clothing help reduce recurrence. Your clinician will discuss options such as topical treatments, peels or lasers only after assessing your skin.",
        ],
      },
    ],
  },
  {
    slug: "what-are-dermal-fillers",
    title: "What are dermal fillers?",
    description: "A balanced guide to hyaluronic acid dermal fillers: what they are, which areas they treat, how long they last, and their limitations and risks.",
    module: "collagen",
    related: ["dermal-fillers", "lip-fillers", "jawline-contouring"],
    updated: "2026-10-16",
    reviewer: null,
    sections: [
      {
        heading: "What they are",
        paragraphs: [
          "Most dermal fillers are injectable gels made from hyaluronic acid (HA), a sugar molecule that occurs naturally in the body. Different HA products vary in firmness and are chosen for different areas and depths.",
        ],
      },
      {
        heading: "How they are used",
        paragraphs: [
          "Fillers add volume where they are placed. They may be used for areas affected by volume loss, folds, or to change contour. The effect is temporary because HA is gradually broken down by the body.",
        ],
      },
      {
        heading: "Risks to understand",
        list: [
          "Common: swelling, bruising, tenderness and lumps.",
          "Less common: infection, delayed inflammatory reactions and migration.",
          "Rare but serious: blockage of a blood vessel, which can damage skin and very rarely affect vision. Injectors should be trained to recognise and manage this.",
        ],
      },
      {
        heading: "Is it right for you?",
        paragraphs: [
          "A consultation should cover your goals, medical history, facial anatomy, alternatives (including no treatment), costs, risks and aftercare. Sometimes the appropriate advice is not to treat.",
        ],
      },
    ],
  },
  {
    slug: "sensitive-skin-and-aesthetic-treatments",
    title: "Facial aesthetic treatments and sensitive skin",
    description: "What sensitive skin can mean, which factors a clinician checks, and how facials, peels, lasers and injectables are adapted to sensitive or reactive skin.",
    module: "skin",
    related: ["hydrafacial", "skin-boosters", "rosacea", "eczema"],
    updated: "2026-10-16",
    reviewer: null,
    sections: [
      {
        heading: "Sensitive skin isn't one condition",
        paragraphs: [
          "People describe skin as sensitive when it stings, burns, reddens or reacts easily. It can be linked to a weakened skin barrier, conditions such as rosacea or eczema, allergies, or overuse of active products.",
        ],
      },
      {
        heading: "What a clinician looks at",
        list: [
          "Any underlying diagnosis, such as rosacea, eczema or contact allergy.",
          "Current and recent products, including retinoids and acids.",
          "Previous reactions to treatments or ingredients.",
          "Skin type and history of pigmentation after irritation.",
        ],
      },
      {
        heading: "How plans may be adapted",
        paragraphs: [
          "Options may include treating the underlying condition first, patch testing, gentler settings, longer intervals or choosing a different approach altogether. Not every treatment will be suitable.",
        ],
      },
    ],
  },
  {
    slug: "understanding-chin-and-profile",
    title: "Understanding chin shape and facial profile",
    description: "What shapes the chin and jawline, and the non-surgical options, such as fillers and jawline slimming injections, or surgical referral that may be discussed.",
    related: ["jawline-contouring", "dermal-fillers", "jawline-slimming"],
    updated: "2026-10-16",
    reviewer: null,
    sections: [
      {
        heading: "What shapes the chin",
        paragraphs: [
          "Chin and jaw shape reflect bone structure, teeth and bite, muscle (including the masseter), fat distribution and skin. Changes with age can also alter profile.",
        ],
      },
      {
        heading: "Options that may be discussed",
        list: [
          "Hyaluronic acid filler to change projection or definition temporarily.",
          "Botulinum toxin for an enlarged masseter muscle, where width is muscular.",
          "Referral for dental, orthodontic or surgical opinion where bite or bone structure is the main factor.",
        ],
      },
      {
        heading: "Setting expectations",
        paragraphs: [
          "Non-surgical options produce temporary, individual results and carry risks. Assessment helps identify which factor is driving the concern and whether treatment is appropriate.",
        ],
      },
    ],
  },
  {
    slug: "anti-ageing-treatments-explained",
    title: "Anti-ageing treatments: how the options differ",
    description:
      "What changes as skin ages, and how anti-wrinkle injections, fillers, skin boosters, Profhilo, HIFU and collagen treatments each address a different part of it.",
    module: "collagen",
    related: ["anti-wrinkle-injections", "dermal-fillers", "skin-boosters", "profhilo", "hifu", "thread-lift", "mnrf", "picolaser"],
    updated: "2026-12-17",
    reviewer: null,
    sections: [
      {
        heading: "What changes as skin ages",
        list: [
          "Collagen and elastin decline, so skin becomes thinner, drier and less firm.",
          "Repeated muscle movement etches lines, such as frown lines and crow's feet.",
          "Fat pads and bone change shape, so some areas lose volume and contours soften.",
          "Years of sun exposure add spots, uneven tone and rough texture.",
        ],
      },
      {
        heading: "Matching the option to the change",
        list: [
          "Lines from movement: anti-wrinkle (botulinum toxin) injections relax the muscles that cause them.",
          "Lost volume or contour: hyaluronic acid fillers restore shape in selected areas.",
          "Dehydrated, crepey skin: skin boosters and Profhilo improve hydration and quality rather than shape.",
          "Mild laxity: HIFU or a thread lift may help some people; significant laxity may need a surgical opinion.",
          "Texture and fine lines: microneedling, MNRF and some laser treatments support collagen renewal over months.",
          "Spots and uneven tone: peels, laser toning or a picosecond laser, always with daily sun protection.",
        ],
      },
      {
        heading: "Daily care still does most of the work",
        paragraphs: [
          "Broad-spectrum sunscreen every day is the single most effective step against visible ageing. A clinician may also suggest a retinoid or other active skincare suited to your skin, and not smoking makes a lasting difference.",
        ],
      },
      {
        heading: "Realistic expectations",
        paragraphs: [
          "Most non-surgical results are gradual and temporary, and the best plans often combine a few approaches over time. A consultation looks at which change is driving your concern, so treatment is aimed at the right one.",
        ],
      },
    ],
  },
  {
    slug: "laser-hair-removal-for-indian-skin",
    title: "Laser hair removal for Indian skin: what to expect",
    description:
      "How laser hair removal is adapted for medium to darker skin, how many sessions it usually takes, the risks to know about, and how to prepare.",
    module: "laser",
    related: ["laser-hair-reduction"],
    updated: "2026-12-20",
    reviewer: null,
    sections: [
      {
        heading: "Why skin type matters",
        paragraphs: [
          "Laser hair removal works because pigment in the hair absorbs the laser's energy. Skin pigment absorbs energy too, so in medium to darker skin, common across India, the laser has to reach the hair while sparing the skin around it.",
          "That is done by choosing the right wavelength, settings and cooling for your skin type. Longer wavelengths, such as diode and Nd:YAG lasers, are generally preferred for darker skin.",
        ],
      },
      {
        heading: "What a course usually looks like",
        list: [
          "A consultation to check your skin type, hair colour, any hormonal factors and the areas to treat.",
          "Often a patch test before the first full session.",
          "A course of several sessions, often six to eight, spaced several weeks apart so follicles can be treated in their growth phase.",
          "Occasional maintenance sessions for some people, especially where hormones drive regrowth.",
        ],
      },
      {
        heading: "Who tends to get the best results",
        list: [
          "Dark, coarse hair usually responds best.",
          "Fine, light, grey or red hair may respond poorly or not at all.",
          "Conditions such as PCOS can stimulate new growth, so medical assessment alongside treatment may help.",
        ],
      },
      {
        heading: "Risks to know about",
        paragraphs: [
          "Temporary redness and swelling are common. Less often, darker skin can develop blistering, burns or temporary darkening or lightening, which is why settings are tested and sun is avoided. Rarely, hair growth increases in nearby areas. Your clinician will explain these before you start.",
        ],
      },
      {
        heading: "How to prepare",
        list: [
          "Avoid sun exposure and tanning before and during the course.",
          "Shave the area as advised, but do not wax, thread or pluck, because the hair root needs to be present.",
          "Tell the clinic about medicines, recent skin treatments and any history of cold sores or keloids.",
        ],
      },
    ],
  },
  {
    slug: "hydrafacial-vs-chemical-peel",
    title: "HydraFacial or chemical peel: which suits your skin?",
    description:
      "How a HydraFacial and a chemical peel differ in results and downtime, and which suits dullness, congestion, pigmentation or acne marks.",
    module: "skin",
    related: ["hydrafacial", "chemical-peels"],
    updated: "2026-12-20",
    reviewer: null,
    sections: [
      {
        heading: "What each one does",
        list: [
          "HydraFacial: a device cleanses, gently exfoliates, extracts with suction and infuses serums. It works on the surface and gives short-term freshness and hydration.",
          "Chemical peel: an acid, such as glycolic, salicylic, lactic or TCA, exfoliates to a chosen depth. Deeper peels can treat pigmentation, acne and texture, with more recovery.",
        ],
      },
      {
        heading: "Choosing by concern",
        list: [
          "Dull, dehydrated skin or a pre-event glow: usually a HydraFacial.",
          "Congested pores and blackheads: either, and they are often combined.",
          "Pigmentation, melasma or acne marks: usually a course of peels, alongside sun protection and skincare.",
          "Active acne: a salicylic peel may help, after the acne itself is assessed.",
        ],
      },
      {
        heading: "Downtime",
        paragraphs: [
          "A HydraFacial usually has no downtime beyond mild redness for a few hours. Light peels may cause flaking for a few days, and deeper peels need longer, with strict sun protection afterwards.",
        ],
      },
      {
        heading: "Can you combine them?",
        paragraphs: [
          "Yes. Many plans use peels to treat a concern over several sessions and a HydraFacial for maintenance or before an event. The order and spacing are planned at your consultation, so the skin is never over-treated.",
        ],
      },
    ],
  },
  {
    slug: "skin-rejuvenation-treatments",
    title: "Skin rejuvenation treatments: which suits which concern",
    description:
      "A guide to skin rejuvenation options, from facials and peels to IPL, laser toning, skin boosters and microneedling, and which concern each one is for.",
    module: "collagen",
    related: ["photofacial", "skin-boosters", "chemical-peels", "laser-toning", "collagen-induction-therapy", "mnrf", "hydrafacial"],
    updated: "2026-12-20",
    reviewer: null,
    sections: [
      {
        heading: "What skin rejuvenation means",
        paragraphs: [
          "Skin rejuvenation is a broad term for treatments that improve the skin's tone, texture, glow or firmness. There is no single best treatment: the right one depends on which of these is bothering you.",
        ],
      },
      {
        heading: "Matching the treatment to the concern",
        list: [
          "Dullness and dehydration: HydraFacial or skin boosters.",
          "Redness and sun spots: IPL photofacial, after diagnosis.",
          "Uneven tone and pigmentation: chemical peels or laser toning.",
          "Fine lines, open pores and acne scars: microneedling (collagen induction therapy) or MNRF.",
          "Overall skin quality and hydration: skin boosters or Profhilo.",
        ],
      },
      {
        heading: "Results and timing",
        paragraphs: [
          "Facials give a quick, short-lived glow. Treatments that stimulate collagen, such as microneedling, MNRF and skin boosters, change the skin gradually over weeks to months and usually need a course.",
        ],
      },
      {
        heading: "Keeping the results",
        paragraphs: [
          "Daily broad-spectrum sunscreen protects any improvement. A simple routine suited to your skin, with active ingredients only as your clinician advises, does the rest.",
        ],
      },
    ],
  },
  {
    slug: "questions-to-ask-at-a-consultation",
    title: "Questions to ask at an aesthetic consultation",
    description: "A practical checklist of questions to ask before any skin, laser or injectable treatment: about the clinician, the treatment, its risks, cost and aftercare.",
    related: [],
    updated: "2026-10-16",
    reviewer: null,
    sections: [
      {
        heading: "About the person treating you",
        list: [
          "What are your qualifications and registration, and who will perform the treatment?",
          "How often do you perform this treatment, and how would you manage a complication?",
        ],
      },
      {
        heading: "About the treatment",
        list: [
          "What is this treatment, and what evidence supports it for my concern?",
          "What results are realistic for me, and how long do they last?",
          "How many sessions might I need, and what is the total cost?",
          "What products or devices will be used, and are they approved for this use?",
        ],
      },
      {
        heading: "About risks and alternatives",
        list: [
          "What are the common and the serious risks?",
          "What are the alternatives, including doing nothing?",
          "What is the recovery time, and what aftercare is needed?",
          "Whom do I contact if I have a concern after treatment?",
        ],
      },
      {
        heading: "Take your time",
        paragraphs: ["You should never feel pressured to decide on the day. It's reasonable to take written information home and return with further questions."],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

/** The article that covers the same topic as a 3D guide (same title), if any — that guide canonicalises to it. */
export const articleForModule = (id: string) => {
  const titles: Record<string, string> = { laser: "how-laser-hair-reduction-works", pigment: "understanding-pigmentation" };
  return titles[id] ? getArticle(titles[id]) : undefined;
};
