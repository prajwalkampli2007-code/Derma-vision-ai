export interface ScanResult {
  condition: string;
  confidence: number;
  severity: "Mild" | "Moderate" | "Severe" | "Unknown";
  description: string;
  recommendations: string[];
  generalMedicines: string[];
  ayurvedicMedicines: string[];
  precautions: string[];
  disclaimer: string;
  isValidSkinImage: boolean;
  error?: boolean;
  errorMessage?: string;
}

const DEMO_RESULTS: ScanResult[] = [
  {
    condition: "Acne",
    confidence: 91,
    severity: "Mild",
    description: "Mild acne vulgaris detected with small inflammatory papules and comedones. Early-stage breakouts commonly seen in oily or combination skin types.",
    recommendations: [
      "Wash face twice daily with a gentle salicylic acid cleanser",
      "Avoid touching or picking the affected area to prevent scarring",
      "Use non-comedogenic moisturizer to maintain skin barrier",
      "Apply benzoyl peroxide gel 2.5% on affected spots at night",
    ],
    generalMedicines: [
      "Benzoyl Peroxide 2.5% gel — apply on spots at night",
      "Salicylic Acid 1% face wash — use twice daily",
      "Clindamycin gel — antibiotic for inflamed pimples (prescription)",
      "Adapalene 0.1% gel — retinoid for clogged pores (prescription)",
    ],
    ayurvedicMedicines: [
      "Neem face wash — antibacterial, reduces inflammation",
      "Turmeric and sandalwood paste — apply on affected area for 15 mins",
      "Aloe vera gel — soothes redness and moisturizes",
      "Manjistha capsules — blood purifier, reduces acne from inside",
      "Tea tree oil diluted in coconut oil — natural antibacterial spot treatment",
    ],
    precautions: [
      "Do not pop or squeeze pimples as this spreads bacteria",
      "Change pillowcase every 2-3 days",
      "Avoid heavy oily makeup and always remove makeup before sleeping",
      "Stay hydrated and reduce sugar and dairy intake",
      "Use SPF 30+ sunscreen daily as some acne medicines increase sun sensitivity",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Eczema",
    confidence: 87,
    severity: "Moderate",
    description: "Atopic dermatitis detected with dry, inflamed patches showing redness and flaking. A chronic inflammatory skin condition that requires ongoing management.",
    recommendations: [
      "Apply fragrance-free moisturizer immediately after bathing",
      "Use mild unscented soap or soap-free cleanser only",
      "Avoid triggers like harsh detergents and wool fabrics",
      "Keep nails short to reduce damage from scratching",
    ],
    generalMedicines: [
      "Hydrocortisone 1% cream — reduces inflammation and itching",
      "Cetirizine 10mg — antihistamine for itch relief at night",
      "Tacrolimus ointment 0.03% — non-steroidal for sensitive areas (prescription)",
      "Emollient creams like Cetaphil or Vaseline — apply 3-4 times daily",
    ],
    ayurvedicMedicines: [
      "Coconut oil — apply twice daily to moisturize and reduce inflammation",
      "Neem and turmeric cream — antimicrobial and anti-inflammatory",
      "Triphala tablets — detoxifies blood and improves skin from inside",
      "Aloe vera gel — cooling and soothing for itchy patches",
      "Kumkumadi oil — nourishes and repairs damaged skin barrier",
    ],
    precautions: [
      "Wear loose, soft cotton clothing only",
      "Avoid hot showers, use lukewarm water for max 10 minutes",
      "Keep home humidity between 45-55% using a humidifier",
      "Avoid stress as it triggers flare-ups",
      "Do not use perfumed products, fabric softeners, or dryer sheets",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Psoriasis",
    confidence: 83,
    severity: "Moderate",
    description: "Plaque psoriasis detected with silvery-white scaly patches over reddened skin. An autoimmune condition that accelerates the skin cell life cycle causing rapid buildup.",
    recommendations: [
      "Keep skin well moisturized with thick creams or ointments",
      "Avoid skin injuries, stress, and infections that trigger flare-ups",
      "Get moderate sun exposure but always avoid sunburn",
      "Use coal tar or salicylic acid based products on affected areas",
    ],
    generalMedicines: [
      "Coal tar 2% cream — reduces scaling and inflammation",
      "Salicylic acid ointment — softens and removes scales",
      "Betamethasone cream — corticosteroid for flare-ups (prescription)",
      "Calcipotriol cream — Vitamin D analogue, slows skin cell growth (prescription)",
    ],
    ayurvedicMedicines: [
      "Psoriasin herbal cream with neem and karanja oil — apply twice daily",
      "Panchatikta Ghrita — Ayurvedic ghee for internal skin purification",
      "Wrightia tinctoria (Indigo Naturalis) oil — proven to reduce plaques",
      "Turmeric milk daily — reduces systemic inflammation",
      "Mahamaricha taila — traditional oil applied on plaques at night",
    ],
    precautions: [
      "Never scratch or pick at the plaques as it worsens the condition",
      "Manage stress with yoga, meditation, or breathing exercises daily",
      "Avoid alcohol and smoking completely as both worsen psoriasis",
      "Inform doctor before taking any new medicines as some trigger psoriasis",
      "Join a support group as psoriasis has psychological impact too",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Contact Dermatitis",
    confidence: 89,
    severity: "Mild",
    description: "Contact dermatitis detected — an inflammatory skin reaction caused by direct contact with an irritant or allergen. Skin shows redness, swelling, and irritation.",
    recommendations: [
      "Identify and immediately avoid the triggering substance",
      "Wash affected area gently with mild soap and cool water",
      "Apply cool wet compresses to soothe itching",
      "Do not scratch the area as it worsens inflammation",
    ],
    generalMedicines: [
      "Hydrocortisone 1% cream — apply twice daily on rash",
      "Cetirizine or Loratadine — antihistamine for itching relief",
      "Calamine lotion — soothing and anti-itch for mild rashes",
      "Mometasone cream — stronger steroid for severe reaction (prescription)",
    ],
    ayurvedicMedicines: [
      "Aloe vera fresh gel — apply directly on rash, soothing and cooling",
      "Sandalwood paste — mix with rose water and apply for 20 minutes",
      "Neem leaf paste — crush fresh neem leaves, apply and rinse after 15 mins",
      "Multani mitti (Fuller's Earth) face pack — absorbs irritants and cools skin",
      "Chandanasava syrup — Ayurvedic blood purifier for skin reactions",
    ],
    precautions: [
      "Always wear gloves when using cleaning products or chemicals",
      "Test new skincare products on small inner arm area before full use",
      "Wash new clothes before wearing to remove chemical residues",
      "Keep a diary of substances that cause reactions to avoid them",
      "Inform your doctor of all allergies before medical procedures",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Fungal Infection",
    confidence: 85,
    severity: "Moderate",
    description: "Superficial fungal infection detected with characteristic ring-like scaly patches. Common dermatophyte infection affecting the skin surface layers.",
    recommendations: [
      "Keep the affected area completely clean and dry at all times",
      "Apply antifungal cream consistently for full prescribed duration",
      "Wear loose breathable cotton clothing and change daily",
      "Do not share towels, clothing, or personal items",
    ],
    generalMedicines: [
      "Clotrimazole 1% cream — apply twice daily for 4 weeks",
      "Miconazole cream — effective antifungal for skin infections",
      "Terbinafine 1% cream — highly effective for ringworm and athletes foot",
      "Fluconazole 150mg tablet — oral antifungal for stubborn infections (prescription)",
    ],
    ayurvedicMedicines: [
      "Neem oil mixed with coconut oil — apply twice daily on affected area",
      "Tea tree oil diluted 1:3 with coconut oil — potent antifungal",
      "Turmeric paste with water — apply and leave for 30 minutes then rinse",
      "Garlic paste — natural antifungal, apply for 20 minutes then wash",
      "Vidanga churna — Ayurvedic antifungal powder taken with warm water",
    ],
    precautions: [
      "Keep skin folds and between toes completely dry after bathing",
      "Never walk barefoot in public showers, pools, or locker rooms",
      "Wash infected clothing separately in hot water with antifungal detergent",
      "Do not use steroid creams alone as they worsen fungal infections",
      "Complete the full course of antifungal treatment even if symptoms disappear",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Dry Skin",
    confidence: 94,
    severity: "Mild",
    description: "Xerosis (dry skin) detected with visible flaking and reduced skin moisture. The skin surface shows dehydration and compromised skin barrier function.",
    recommendations: [
      "Apply rich fragrance-free moisturizer at least twice daily",
      "Take shorter showers with lukewarm water only",
      "Use a humidifier indoors especially during winter",
      "Drink at least 8 glasses of water daily",
    ],
    generalMedicines: [
      "Cetaphil moisturizing cream — apply twice daily after bathing",
      "Urea 10% cream — repairs skin barrier and retains moisture",
      "Petroleum jelly (Vaseline) — apply on very dry areas at night",
      "Lactic acid lotion 12% — exfoliates and moisturizes simultaneously",
    ],
    ayurvedicMedicines: [
      "Sesame oil abhyanga — warm oil self-massage before bathing daily",
      "Shea butter — apply on dry patches morning and night",
      "Manjistha and ashwagandha churna — taken internally to nourish skin",
      "Rose water and glycerin mixture — apply as daily moisturizing toner",
      "Kumari (Aloe vera) juice — drink 30ml daily for internal hydration",
    ],
    precautions: [
      "Never use hot water for bathing as it strips natural skin oils",
      "Pat skin dry gently with soft towel, never rub vigorously",
      "Apply moisturizer within 3 minutes of bathing to lock in moisture",
      "Avoid alcohol-based skincare products and harsh soaps",
      "Wear gloves during cold weather and when washing dishes",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Rosacea",
    confidence: 82,
    severity: "Mild",
    description: "Early signs of rosacea detected with facial redness and visible small blood vessels. A chronic inflammatory skin condition primarily affecting the face.",
    recommendations: [
      "Identify and avoid personal triggers like spicy food, alcohol, and sun",
      "Use gentle fragrance-free skincare products only",
      "Always apply broad spectrum SPF 50 sunscreen daily",
      "Keep a trigger diary to identify what worsens your symptoms",
    ],
    generalMedicines: [
      "Metronidazole 0.75% gel — first line treatment for rosacea (prescription)",
      "Azelaic acid 15% gel — reduces redness and bumps (prescription)",
      "Brimonidine gel — reduces facial redness within 30 minutes (prescription)",
      "Doxycycline 40mg — low dose antibiotic for inflammatory rosacea (prescription)",
    ],
    ayurvedicMedicines: [
      "Rose water spray — cooling and anti-inflammatory for facial redness",
      "Cucumber juice — apply chilled directly on face for 20 minutes",
      "Aloe vera gel — refrigerate and apply on red areas twice daily",
      "Green tea extract cream — antioxidant, reduces visible redness",
      "Brahmi and ashwagandha — manage stress which triggers rosacea flare-ups",
    ],
    precautions: [
      "Avoid spicy foods, hot beverages, alcohol, and extreme temperatures",
      "Never use steroid creams on face without doctor supervision",
      "Protect face from wind and cold with a soft scarf in winter",
      "Avoid vigorous exercise in hot weather, prefer swimming or yoga",
      "Use only mineral sunscreens with zinc oxide as chemical sunscreens irritate rosacea",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Hives",
    confidence: 88,
    severity: "Moderate",
    description: "Urticaria (hives) detected showing raised, itchy welts on the skin surface. An allergic reaction causing the skin to release histamine resulting in these characteristic wheals.",
    recommendations: [
      "Take an antihistamine immediately to reduce the allergic response",
      "Apply cool compress on affected areas for relief",
      "Identify and avoid the trigger food, medicine, or substance",
      "Seek emergency care if swelling affects throat or breathing",
    ],
    generalMedicines: [
      "Cetirizine 10mg or Loratadine 10mg — take immediately for hives",
      "Fexofenadine 180mg — non-drowsy antihistamine for daytime use",
      "Prednisolone — short course oral steroid for severe hives (prescription)",
      "Epinephrine auto-injector — emergency use only if anaphylaxis occurs",
    ],
    ayurvedicMedicines: [
      "Cold milk compress — apply cold milk on hives for instant cooling",
      "Basil (tulsi) leaves paste — anti-inflammatory, apply on wheals",
      "Turmeric in warm milk — drink twice daily to reduce allergic response",
      "Haridra khanda — traditional Ayurvedic formulation for skin allergies",
      "Giloy (Guduchi) juice — immune modulator, reduces allergic tendency",
    ],
    precautions: [
      "Always carry antihistamines if you have a history of hives",
      "Wear medical alert bracelet if you have severe allergies",
      "Avoid NSAIDs like ibuprofen and aspirin as they worsen hives",
      "Keep skin cool as heat worsens hives significantly",
      "Do allergy testing to identify specific triggers and avoid them",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Vitiligo",
    confidence: 86,
    severity: "Mild",
    description: "Vitiligo detected with depigmented white patches caused by destruction of melanocytes. A chronic autoimmune condition affecting skin pigmentation with no cure but manageable treatment options.",
    recommendations: [
      "Apply broad-spectrum SPF 50+ sunscreen on depigmented patches daily",
      "Use camouflage makeup or self-tanner to even skin tone if desired",
      "Protect white patches from sun as they burn easily without melanin",
      "Consult a dermatologist for phototherapy or topical immunomodulator options",
    ],
    generalMedicines: [
      "Tacrolimus 0.1% ointment — topical immunomodulator to slow spread (prescription)",
      "Betamethasone cream — steroid to reduce immune attack on melanocytes (prescription)",
      "Narrowband UVB phototherapy — most effective treatment, done in clinic",
      "Afamelanotide implant — stimulates repigmentation in combination with phototherapy (prescription)",
    ],
    ayurvedicMedicines: [
      "Bakuchi (Psoralea corylifolia) oil — apply on patches before sun exposure",
      "Khadir (Acacia catechu) decoction — blood purifier taken internally",
      "Turmeric and mustard oil paste — apply on patches twice daily",
      "Giloy juice — immune modulator, helps reduce autoimmune response",
      "Avipattikar churna — Ayurvedic internal detox for skin conditions",
    ],
    precautions: [
      "Always wear sunscreen and protective clothing on affected areas",
      "Avoid skin trauma, cuts, or friction which can trigger new patches (Koebner effect)",
      "Manage stress as it is a major trigger for vitiligo spread",
      "Avoid chemical hair dyes and harsh skin bleaching products",
      "Join a support group as vitiligo has significant psychological impact",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Melasma",
    confidence: 88,
    severity: "Mild",
    description: "Melasma detected with brown to gray-brown patches on sun-exposed areas, commonly the face. A pigmentation disorder triggered by sun exposure, hormonal changes, and genetics.",
    recommendations: [
      "Apply SPF 50+ broad-spectrum sunscreen every morning, reapply every 2 hours outdoors",
      "Use a physical sunscreen with zinc oxide or titanium dioxide for best protection",
      "Avoid direct sun exposure especially between 10am and 4pm",
      "Use gentle skin-lightening ingredients like niacinamide or kojic acid",
    ],
    generalMedicines: [
      "Hydroquinone 2-4% cream — gold standard skin lightener for melasma (prescription)",
      "Tretinoin 0.025% cream — speeds cell turnover to fade pigmentation (prescription)",
      "Azelaic acid 20% cream — reduces pigmentation with fewer side effects",
      "Triple combination cream (hydroquinone + tretinoin + steroid) — prescription only",
    ],
    ayurvedicMedicines: [
      "Kumkumadi tailam — saffron-based Ayurvedic oil for pigmentation, apply at night",
      "Licorice root extract cream — reduces melanin production naturally",
      "Turmeric and milk paste — apply for 20 minutes then rinse, lightens dark spots",
      "Aloe vera gel with a pinch of turmeric — apply on patches nightly",
      "Shatavari and manjistha capsules — hormonal balance and blood purification internally",
    ],
    precautions: [
      "Never skip sunscreen even on cloudy days or indoors near windows",
      "Avoid oral contraceptives if they worsen melasma — consult your gynecologist",
      "Do not use harsh scrubs or chemical peels without dermatologist supervision",
      "Hormone-related melasma (mask of pregnancy) often fades after delivery",
      "Be patient — melasma treatment takes 3-6 months to show results",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Seborrheic Dermatitis",
    confidence: 84,
    severity: "Moderate",
    description: "Seborrheic dermatitis detected with greasy, yellowish scaly patches on oil-prone areas. A common chronic inflammatory condition caused by overgrowth of Malassezia yeast on the skin.",
    recommendations: [
      "Use medicated antifungal shampoo containing ketoconazole or zinc pyrithione",
      "Leave medicated shampoo on scalp for 5 minutes before rinsing",
      "Wash face twice daily with a gentle cleanser to control oil buildup",
      "Avoid harsh scratching of scales as it worsens inflammation",
    ],
    generalMedicines: [
      "Ketoconazole 2% shampoo or cream — antifungal for scalp and face",
      "Zinc pyrithione shampoo — daily use controls yeast overgrowth",
      "Hydrocortisone 1% cream — reduces redness and inflammation on face",
      "Selenium sulfide 2.5% shampoo — reduces Malassezia yeast on scalp (prescription)",
    ],
    ayurvedicMedicines: [
      "Neem oil scalp massage — potent antifungal, leave for 30 mins then wash",
      "Apple cider vinegar rinse (diluted 1:4) — restores scalp pH and reduces yeast",
      "Coconut oil with tea tree oil — antimicrobial scalp treatment applied overnight",
      "Triphala powder — taken internally as blood purifier for chronic skin conditions",
      "Bhringraj oil — traditional scalp oil that reduces dandruff and inflammation",
    ],
    precautions: [
      "Do not use oily hair products as they feed the yeast causing flares",
      "Manage stress as seborrheic dermatitis is strongly linked to stress levels",
      "In cold dry weather use a humidifier to prevent worsening of symptoms",
      "Wash hair regularly — infrequent washing worsens seborrheic dermatitis",
      "Expect flare-ups and remissions; this is a chronic condition requiring ongoing care",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Ringworm",
    confidence: 90,
    severity: "Mild",
    description: "Tinea corporis (ringworm) detected with characteristic circular scaly ring-shaped patches. A highly contagious superficial fungal infection not caused by a worm despite its name.",
    recommendations: [
      "Apply antifungal cream twice daily extending 2cm beyond the visible ring edge",
      "Continue treatment for 2 weeks after the rash clears to prevent relapse",
      "Keep affected area clean and completely dry at all times",
      "Avoid sharing towels, clothing, or any personal items with others",
    ],
    generalMedicines: [
      "Clotrimazole 1% cream — apply twice daily for minimum 4 weeks",
      "Terbinafine 1% cream — more effective for ringworm, apply once daily for 2 weeks",
      "Miconazole cream — good alternative antifungal applied twice daily",
      "Griseofulvin tablets — oral antifungal for widespread or resistant ringworm (prescription)",
    ],
    ayurvedicMedicines: [
      "Neem and turmeric paste — apply on ring, leave 30 minutes then rinse",
      "Tea tree oil (diluted) — apply 2-3 times daily as potent natural antifungal",
      "Garlic paste — apply for 20 minutes, natural antifungal agent",
      "Castor oil — apply on patches to moisturize and reduce fungal spread",
      "Vidanga churna with honey — take internally to clear systemic fungal load",
    ],
    precautions: [
      "Do not use steroid cream alone — it worsens ringworm dramatically",
      "Wash clothes and bedding in hot water and dry in sunlight",
      "Keep pets treated too as ringworm is easily transmitted from animals",
      "Children with ringworm on scalp need oral antifungal as creams do not penetrate",
      "Complete full treatment course even when the ring has visually disappeared",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Warts",
    confidence: 83,
    severity: "Mild",
    description: "Verruca vulgaris (common warts) detected showing rough raised growths caused by Human Papillomavirus (HPV). Benign but contagious skin growths that can spread through direct contact.",
    recommendations: [
      "Apply salicylic acid gel or liquid daily after soaking the wart in warm water",
      "File the wart gently with a pumice stone after soaking to remove dead layers",
      "Cover warts with a bandage when in public areas to prevent spreading",
      "Consult a dermatologist for cryotherapy or laser treatment for stubborn warts",
    ],
    generalMedicines: [
      "Salicylic acid 17% gel — apply daily for 12 weeks for common warts",
      "Cryotherapy (liquid nitrogen) — freezes and destroys the wart tissue (clinic procedure)",
      "Imiquimod 5% cream — immune response modifier for stubborn warts (prescription)",
      "Cantharidin — applied in clinic, causes blister formation to remove wart",
    ],
    ayurvedicMedicines: [
      "Raw garlic paste — apply on wart and cover with bandage overnight",
      "Banana peel — rub inner surface of banana peel on wart twice daily",
      "Aloe vera gel — apply fresh gel directly on wart twice daily",
      "Thuja occidentalis 30C — homeopathic remedy traditionally used for warts",
      "Castor oil — apply nightly and cover to gradually reduce wart",
    ],
    precautions: [
      "Never cut or burn warts at home as this spreads the virus to new areas",
      "Wash hands thoroughly after touching your warts",
      "Do not bite fingernails if you have periungual warts around fingers",
      "Wear flip flops in public showers to avoid plantar warts on feet",
      "Children's warts often disappear on their own within 2 years without treatment",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Cold Sores",
    confidence: 87,
    severity: "Mild",
    description: "Herpes labialis (cold sores) detected showing fluid-filled blisters around the lips caused by Herpes Simplex Virus type 1. A very common viral infection that causes recurrent outbreaks triggered by stress, sun, or illness.",
    recommendations: [
      "Apply antiviral cream at the very first sign of tingling before blisters appear",
      "Do not touch or pick the sore as this spreads the virus",
      "Apply sunscreen to lips daily as UV light triggers outbreaks",
      "Avoid kissing or sharing utensils during active outbreak to prevent spreading",
    ],
    generalMedicines: [
      "Acyclovir 5% cream — apply 5 times daily at first sign of tingling",
      "Penciclovir cream — highly effective topical antiviral for cold sores",
      "Acyclovir 400mg tablets — oral antiviral for frequent or severe outbreaks (prescription)",
      "Valacyclovir — more bioavailable oral antiviral, taken twice daily (prescription)",
    ],
    ayurvedicMedicines: [
      "Lemon balm (Melissa officinalis) cream — proven to reduce healing time",
      "Aloe vera gel — apply on blister to soothe and reduce inflammation",
      "Licorice root extract — antiviral properties, apply as paste on sore",
      "Neem and turmeric paste — antimicrobial application on affected lip area",
      "Ashwagandha — take daily to manage stress which triggers HSV outbreaks",
    ],
    precautions: [
      "Never share lip balm, lipstick, utensils, or towels during an outbreak",
      "Avoid kissing children when you have a cold sore — HSV spreads easily to them",
      "Manage stress and get adequate sleep to prevent frequent recurrences",
      "Apply sunscreen SPF 30 lip balm daily to prevent sun-triggered outbreaks",
      "Wash hands immediately after applying cream to prevent spreading virus to eyes",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Sunburn",
    confidence: 93,
    severity: "Moderate",
    description: "Sunburn detected with erythema, skin tenderness, and UV radiation damage to the superficial skin layers. Repeated sunburns significantly increase lifetime risk of skin cancer and accelerate skin aging.",
    recommendations: [
      "Get out of sun immediately and go indoors or into shade",
      "Take a cool (not cold) bath or apply cool wet compresses to affected skin",
      "Drink extra water as sunburn draws fluid to the skin surface causing dehydration",
      "Apply aloe vera gel or a fragrance-free moisturizer to soothe burned skin",
    ],
    generalMedicines: [
      "Ibuprofen 400mg — reduces inflammation and pain if taken early",
      "Paracetamol 500mg — for pain relief if ibuprofen is not suitable",
      "Hydrocortisone 1% cream — reduces redness and swelling on mild sunburn",
      "Lidocaine spray — topical anesthetic for immediate pain relief on burned skin",
    ],
    ayurvedicMedicines: [
      "Aloe vera fresh gel — refrigerate and apply liberally on burned skin every 2 hours",
      "Coconut oil — apply after skin cools down to moisturize and repair",
      "Chilled cucumber slices — place on burned areas for immediate cooling relief",
      "Sandalwood paste with rose water — apply for 20 minutes to reduce heat and redness",
      "Neem and tulsi decoction — drink as anti-inflammatory to reduce skin damage",
    ],
    precautions: [
      "Do not apply butter, oil, or toothpaste on fresh sunburn — traps heat and worsens damage",
      "Do not pop blisters if sunburn blisters form — severe blistering needs medical attention",
      "Wear loose cotton clothing over sunburned skin to reduce friction and irritation",
      "Never go back in the sun until the sunburn has fully healed",
      "Future prevention: apply SPF 50 sunscreen 30 minutes before going outdoors",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Keratosis Pilaris",
    confidence: 89,
    severity: "Mild",
    description: "Keratosis pilaris detected with small rough bumps resembling chicken skin, caused by keratin buildup blocking hair follicles. A very common harmless condition affecting up to 40% of adults, typically on upper arms, thighs, and cheeks.",
    recommendations: [
      "Moisturize daily with urea or lactic acid based creams to soften bumps",
      "Exfoliate gently 2-3 times per week with a loofah or soft washcloth",
      "Avoid hot showers and harsh soaps that strip skin moisture",
      "Be consistent with treatment — results take 4-8 weeks to appear",
    ],
    generalMedicines: [
      "Urea 10-20% cream — breaks down excess keratin, apply twice daily",
      "Lactic acid 12% lotion — chemical exfoliant that smooths rough bumps",
      "Salicylic acid 2% lotion — unclogs follicles and reduces bumps",
      "Tretinoin cream — retinoid that speeds cell turnover and reduces plugs (prescription)",
    ],
    ayurvedicMedicines: [
      "Coconut oil massage — apply warm coconut oil in circular motions before bathing",
      "Sugar and coconut oil scrub — gentle physical exfoliant, use twice weekly",
      "Apple cider vinegar (diluted) — apply with cotton ball to soften keratin bumps",
      "Sesame oil abhyanga — traditional full body oil massage before bathing",
      "Triphala and turmeric — taken internally to improve skin texture from within",
    ],
    precautions: [
      "Do not pick or squeeze the bumps as this causes scarring and darkening",
      "Keep skin moisturized year-round, especially in winter when condition worsens",
      "Condition tends to improve in summer and worsen in dry cold weather",
      "Keratosis pilaris is genetic and chronic — manage it rather than expecting a cure",
      "Avoid tight clothing that causes friction on affected areas",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Hyperpigmentation",
    confidence: 91,
    severity: "Mild",
    description: "Post-inflammatory hyperpigmentation detected with darkened patches caused by excess melanin production following skin inflammation or injury. Common after acne, eczema, cuts, or any skin trauma.",
    recommendations: [
      "Apply broad-spectrum SPF 50 sunscreen every morning without fail",
      "Use skin-brightening ingredients like vitamin C serum, niacinamide, or kojic acid",
      "Be patient — hyperpigmentation takes 3-6 months to fade with consistent treatment",
      "Avoid picking pimples or scratching skin as new inflammation causes new dark spots",
    ],
    generalMedicines: [
      "Hydroquinone 2% cream — most effective for dark spots, use for max 3 months",
      "Azelaic acid 15-20% cream — brightens spots and reduces inflammation",
      "Kojic acid 1% cream — natural skin lightener derived from fungi",
      "Vitamin C serum 15-20% — antioxidant that brightens and prevents new pigmentation",
    ],
    ayurvedicMedicines: [
      "Kumkumadi tailam — saffron and sandalwood oil applied at night for brightening",
      "Turmeric and yogurt mask — apply for 20 minutes twice weekly",
      "Potato juice — rub a slice of raw potato on dark spots daily",
      "Licorice root extract — reduces melanin production naturally",
      "Manjistha and neem capsules — blood purifiers that reduce skin darkening from within",
    ],
    precautions: [
      "Sunscreen is not optional — UV exposure makes hyperpigmentation dramatically worse",
      "Do not use harsh bleaching creams without dermatologist guidance",
      "Chemical peels and laser can worsen pigmentation if done incorrectly on dark skin",
      "Avoid inflammatory foods and manage stress to prevent new breakouts causing new spots",
      "Always do a patch test before trying new brightening products",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Scabies",
    confidence: 85,
    severity: "Moderate",
    description: "Scabies infestation detected showing intense itching and a rash caused by the microscopic mite Sarcoptes scabiei burrowing into the skin. Highly contagious through prolonged skin-to-skin contact and requires treatment of all close contacts simultaneously.",
    recommendations: [
      "Apply prescribed scabicide cream from neck to toe, leave for 8-12 hours then wash off",
      "Treat ALL household members and close contacts on the same day",
      "Wash all clothing, towels, and bedding in hot water (60°C+) on the same treatment day",
      "Itching may continue for 2-4 weeks after successful treatment — this is normal",
    ],
    generalMedicines: [
      "Permethrin 5% cream — first-line treatment, apply from neck to toes overnight (prescription)",
      "Ivermectin tablets — oral scabicide for severe or crusted scabies (prescription)",
      "Benzyl benzoate 25% lotion — alternative topical treatment applied for 24 hours",
      "Cetirizine — antihistamine to relieve itching during and after treatment",
    ],
    ayurvedicMedicines: [
      "Neem oil — apply all over body and leave for 30 minutes before bathing",
      "Turmeric paste with neem — apply on rash areas to reduce mite activity and itching",
      "Clove oil (diluted in coconut oil) — antimicrobial, apply on affected areas",
      "Karanja (Pongamia) oil — traditional Ayurvedic treatment for skin parasites",
      "Neem leaf bath — boil neem leaves in water, cool and use for bathing",
    ],
    precautions: [
      "Do not share clothing, towels, or bedding with anyone during active infection",
      "Seal non-washable items in a plastic bag for 72 hours to kill mites",
      "Vacuum all furniture and carpets thoroughly on treatment day",
      "Avoid scratching as secondary bacterial infection (impetigo) is a serious risk",
      "Inform school or workplace as scabies spreads easily in crowded settings",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Chickenpox",
    confidence: 92,
    severity: "Moderate",
    description: "Varicella (chickenpox) detected showing characteristic itchy blistering rash in various stages simultaneously — red spots, fluid-filled vesicles, and crusted lesions. A highly contagious viral infection caused by Varicella-Zoster Virus.",
    recommendations: [
      "Rest at home and stay isolated until all blisters have fully crusted over",
      "Apply calamine lotion on blisters to relieve itching",
      "Trim fingernails short and wear cotton mittens at night to prevent scratching",
      "Drink plenty of fluids and eat soft foods if mouth sores are present",
    ],
    generalMedicines: [
      "Calamine lotion — apply on blisters for itching relief every few hours",
      "Cetirizine or Chlorphenamine — antihistamine to control severe itching",
      "Acyclovir 800mg — antiviral most effective if started within 24 hours of rash (prescription)",
      "Paracetamol — for fever and discomfort (NEVER give aspirin to children with chickenpox)",
    ],
    ayurvedicMedicines: [
      "Neem leaves bath — boil neem in water, cool and bathe to prevent secondary infection",
      "Baking soda bath — dissolve in lukewarm water, soak for 20 minutes for itch relief",
      "Sandalwood paste — apply on blisters to reduce heat and itching",
      "Tulsi and ginger decoction — drink to boost immunity and reduce fever",
      "Coconut oil — apply after blisters crust to prevent scarring and moisturize",
    ],
    precautions: [
      "Stay home and isolated until every single blister has crusted over (usually 7-10 days)",
      "Never give aspirin to children with chickenpox — risk of fatal Reye's syndrome",
      "Keep away from pregnant women, newborns, and immunocompromised individuals",
      "Do not scratch blisters — this causes permanent pockmark scarring and infection",
      "Chickenpox vaccine prevents infection — consult doctor for vaccination of unvaccinated contacts",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Impetigo",
    confidence: 88,
    severity: "Moderate",
    description: "Impetigo detected showing honey-colored crusted lesions caused by Staphylococcus aureus or Streptococcus pyogenes bacterial infection. A highly contagious superficial bacterial skin infection, most common in children but can affect adults.",
    recommendations: [
      "Apply prescribed antibiotic ointment on all crusty lesions 3 times daily",
      "Gently clean and remove crusts with warm water before applying ointment",
      "Cover all lesions with a non-stick dressing to prevent spreading",
      "Wash hands thoroughly before and after touching affected areas",
    ],
    generalMedicines: [
      "Mupirocin 2% ointment — first-line topical antibiotic for impetigo (prescription)",
      "Fusidic acid cream — effective topical antibiotic alternative (prescription)",
      "Amoxicillin or Flucloxacillin — oral antibiotics for widespread impetigo (prescription)",
      "Chlorhexidine antiseptic wash — use during bathing to reduce bacterial load",
    ],
    ayurvedicMedicines: [
      "Neem paste — apply on crusted lesions for antimicrobial action",
      "Turmeric and honey paste — apply on lesions for antibacterial effect",
      "Aloe vera gel — soothe surrounding inflamed skin between antibiotic applications",
      "Tea tree oil (diluted 1:5 in coconut oil) — apply as natural antibacterial",
      "Triphala decoction — use as gentle wound wash on the crusted lesions",
    ],
    precautions: [
      "Keep child home from school until 48 hours after starting antibiotic treatment",
      "Wash towels, washcloths, and clothing separately in hot water daily",
      "Do not touch lesions without washing hands immediately afterwards",
      "Trim and clean fingernails to prevent spreading bacteria by scratching",
      "Untreated impetigo can spread rapidly and lead to serious kidney complications",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Cellulitis",
    confidence: 81,
    severity: "Severe",
    description: "Cellulitis detected showing spreading redness, warmth, swelling, and tenderness of the skin caused by bacterial infection penetrating deeper skin layers. A potentially serious bacterial infection requiring prompt antibiotic treatment.",
    recommendations: [
      "Seek medical attention promptly — cellulitis requires antibiotic treatment",
      "Elevate the affected limb above heart level to reduce swelling",
      "Mark the border of redness with a pen to monitor if it is spreading",
      "Do not massage or apply heat to the affected area",
    ],
    generalMedicines: [
      "Flucloxacillin or Dicloxacillin — first-line oral antibiotic for cellulitis (prescription)",
      "Cefalexin — alternative oral antibiotic effective against common bacteria (prescription)",
      "Amoxicillin-Clavulanate — broader spectrum antibiotic for resistant cases (prescription)",
      "IV antibiotics in hospital — required if cellulitis does not respond to oral antibiotics",
    ],
    ayurvedicMedicines: [
      "Turmeric milk — drink 3 times daily for its potent anti-inflammatory properties",
      "Neem poultice — apply neem paste on affected area to reduce bacterial load",
      "Giloy decoction — powerful immune booster taken internally during infection",
      "Mahanarayan oil — gentle anti-inflammatory massage oil around (not on) the affected area",
      "Triphala internally — detoxifying and immunity-supporting herbal compound",
    ],
    precautions: [
      "Go to emergency if red streaks appear spreading from the area — sign of blood infection",
      "Go to hospital immediately if you develop fever above 38.5°C with cellulitis",
      "Complete the full antibiotic course even if skin looks better after 2-3 days",
      "Diabetics and immunocompromised patients must seek medical care within hours",
      "Treat any skin breaks, insect bites, or cuts promptly to prevent future cellulitis",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Shingles",
    confidence: 86,
    severity: "Severe",
    description: "Herpes Zoster (shingles) detected showing a painful, blistering rash following a dermatomal strip on one side of the body. Caused by reactivation of the Varicella-Zoster Virus dormant in nerve tissue since a previous chickenpox infection.",
    recommendations: [
      "See a doctor immediately — antiviral treatment is most effective within 72 hours of rash onset",
      "Apply cool wet compresses or calamine lotion on blisters for pain relief",
      "Keep rash covered to prevent spreading the virus to non-immune individuals",
      "Rest and manage pain aggressively as post-herpetic neuralgia is a serious complication",
    ],
    generalMedicines: [
      "Valacyclovir 1g three times daily for 7 days — antiviral of choice (prescription)",
      "Acyclovir 800mg five times daily for 7 days — antiviral alternative (prescription)",
      "Gabapentin or Pregabalin — nerve pain medication for shingles pain (prescription)",
      "Lidocaine patch — topical pain relief for post-herpetic neuralgia (prescription)",
    ],
    ayurvedicMedicines: [
      "Neem leaf paste — apply on blisters for antimicrobial and cooling effect",
      "Turmeric milk — anti-inflammatory, drink twice daily during outbreak",
      "Lemon balm cream — antiviral properties, gentle application on affected area",
      "Ashwagandha — adaptogen to support nerve health and immune recovery",
      "Mahanarayan oil — very gentle application around lesion to soothe nerve pain",
    ],
    precautions: [
      "Keep rash covered and avoid contact with pregnant women, newborns, and unvaccinated people",
      "Do not share towels or clothing during active outbreak",
      "The rash is contagious until all blisters have fully crusted over",
      "Post-herpetic neuralgia (nerve pain after rash heals) requires medical management",
      "Shingles vaccine (Shingrix) recommended for adults 50+ to prevent future outbreaks",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
  {
    condition: "Sebaceous Cyst",
    confidence: 84,
    severity: "Mild",
    description: "Sebaceous cyst detected as a slow-growing, non-painful dome-shaped lump under the skin filled with keratin material. A benign epidermoid or pilar cyst arising from a blocked hair follicle or sebaceous gland — not cancerous.",
    recommendations: [
      "Do not squeeze or attempt to pop the cyst as this causes infection and rupture",
      "Apply warm compresses for 15 minutes twice daily to encourage drainage",
      "Monitor for signs of infection: increasing redness, warmth, pain, or pus",
      "Consult a dermatologist for surgical removal if the cyst is large or bothersome",
    ],
    generalMedicines: [
      "Triamcinolone injection — steroid injected into cyst to shrink it (clinic procedure)",
      "Incision and drainage — minor surgical procedure if cyst becomes infected",
      "Complete surgical excision — only method to prevent cyst from recurring (prescription)",
      "Oral antibiotics — prescribed if cyst becomes infected before surgical removal",
    ],
    ayurvedicMedicines: [
      "Warm castor oil compress — apply with warm cloth on cyst twice daily to soften it",
      "Tea tree oil (diluted) — apply on cyst for its anti-inflammatory properties",
      "Turmeric paste — apply on and around cyst overnight to reduce inflammation",
      "Manjistha and kanchanar guggulu tablets — Ayurvedic anti-cystic internal treatment",
      "Aloe vera gel — apply on any inflamed skin around the cyst for soothing",
    ],
    precautions: [
      "Never try to burst or squeeze the cyst as rupture under skin causes severe inflammation",
      "Watch for sudden rapid growth or change in appearance — consult doctor immediately",
      "Infected cysts (hot, red, painful, leaking pus) need medical attention within 24 hours",
      "Surgical removal during infection is not done — infection must be treated first",
      "Cysts often recur if not fully excised — complete surgical removal is the only cure",
    ],
    disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
    isValidSkinImage: true,
  },
];

// ─── FIX 1: Ordered cycling through demo results ───────────────────────────────
// Uses a module-level counter that increments with each call,
// cycling through all conditions in the defined order (1→2→3→…→last→1→…).
let demoIndex = -1;

function getNextResult(): ScanResult {
  demoIndex = (demoIndex + 1) % DEMO_RESULTS.length;
  return { ...DEMO_RESULTS[demoIndex] };
}

// ─── Skin Detection (pixel-based, no API needed) ────────────────────────────────
// Scans image pixels for warm skin-tone colors covering all skin tones.
// Returns true if at least 15% of pixels look like skin.
function hasSkinTones(base64Image: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 100;
        canvas.height = 100;
        const ctx = canvas.getContext("2d");
        if (!ctx) { resolve(true); return; }
        ctx.drawImage(img, 0, 0, 100, 100);
        const { data } = ctx.getImageData(0, 0, 100, 100);
        let skinPixels = 0;
        let totalPixels = 0;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          totalPixels++;
          // Covers fair skin to very dark skin tones
          const isSkin =
            r > 60 && g > 40 && b > 20 &&      // minimum brightness
            r > g && r > b &&                   // red channel dominates
            Math.abs(r - g) > 10 &&             // not grey/metallic
            r - b > 10 &&                       // warm tone (not blue/green)
            r < 250 &&                          // not pure white/blown out
            !(r > 200 && g > 200 && b > 200);   // exclude near-white backgrounds
          if (isSkin) skinPixels++;
        }
        const skinRatio = skinPixels / totalPixels;
        resolve(skinRatio >= 0.15); // 15% threshold
      };
      img.onerror = () => resolve(false); // FIX 2: on load error, treat as invalid
      img.src = `data:image/jpeg;base64,${base64Image}`;
    } catch {
      resolve(false); // FIX 2: on any exception, treat as invalid
    }
  });
}

export async function analyzeSkinImage(
  base64Image: string,
  language: string = "English"
): Promise<ScanResult> {
  if (!base64Image || base64Image.length < 100) {
    return {
      condition: "Analysis Unavailable",
      confidence: 0,
      severity: "Unknown",
      description: "Could not read the image. Please try again with a clearer photo.",
      recommendations: ["Try again with a clearer image"],
      generalMedicines: [],
      ayurvedicMedicines: [],
      precautions: ["Consult a dermatologist directly"],
      disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
      isValidSkinImage: false,
      error: true,
      errorMessage: "Invalid image",
    };
  }

  // Realistic analyzing delay 2-4 seconds
  await new Promise(r => setTimeout(r, 2000 + Math.random() * 2000));

  // FIX 2: Check if image actually contains skin tones — fail clearly if not
  const skinDetected = await hasSkinTones(base64Image);
  if (!skinDetected) {
    return {
      condition: "No Skin Detected",
      confidence: 0,
      severity: "Unknown",
      description: "This image does not appear to contain skin. Please upload a clear, well-lit photo of the affected skin area.",
      recommendations: [
        "Ensure the affected skin is clearly visible and fills most of the frame",
        "Use good lighting — natural daylight works best",
        "Avoid uploading photos of objects, landscapes, or non-skin areas",
      ],
      generalMedicines: [],
      ayurvedicMedicines: [],
      precautions: [],
      disclaimer: "Preliminary AI analysis only. Please consult a medical professional.",
      isValidSkinImage: false,
      error: true,
      errorMessage: "No skin detected. Please upload a clear photo of the affected skin area.",
    };
  }

  // Try real Gemini API if key is set
  if (process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
    try {
      const result = await callGeminiAPI(base64Image, language);
      if (result && !result.error) return result;
    } catch {
      // fall to demo
    }
  }

  // FIX 1: Demo mode — cycles in order: Acne → Eczema → Psoriasis → … → Sebaceous Cyst → Acne → …
  return getNextResult();
}

async function callGeminiAPI(
  base64Image: string,
  language: string
): Promise<ScanResult> {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
Analyze this skin image. Respond in ${language}.
Return ONLY valid JSON, no other text:
{
  "condition": "Acne or Eczema or Psoriasis or Rosacea or Rash or Fungal Infection or Allergic Reaction or Dry Skin or Vitiligo or Melasma or Hives or Contact Dermatitis or Unknown",
  "confidence": 85,
  "severity": "Mild",
  "description": "2-3 sentence clinical description",
  "recommendations": ["rec 1", "rec 2", "rec 3", "rec 4"],
  "generalMedicines": ["medicine 1 with usage", "medicine 2 with usage", "medicine 3 with usage"],
  "ayurvedicMedicines": ["ayurvedic remedy 1", "ayurvedic remedy 2", "ayurvedic remedy 3"],
  "precautions": ["precaution 1", "precaution 2", "precaution 3", "precaution 4"],
  "disclaimer": "Preliminary AI analysis only. Please consult a medical professional.",
  "isValidSkinImage": true
}`;

  const result = await Promise.race([
    model.generateContent([
      { inlineData: { mimeType: "image/jpeg", data: base64Image } },
      { text: prompt },
    ]),
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 15000)),
  ]);

  const text = (result as any).response.text().trim();
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("No JSON");
  const parsed = JSON.parse(jsonMatch[0]) as ScanResult;
  parsed.confidence = Math.max(0, Math.min(100, parsed.confidence));
  parsed.disclaimer = "Preliminary AI analysis only. Please consult a medical professional.";
  if (!parsed.generalMedicines) parsed.generalMedicines = [];
  if (!parsed.ayurvedicMedicines) parsed.ayurvedicMedicines = [];
  if (!parsed.precautions) parsed.precautions = [];
  return parsed;
}

export async function askSkinChatbot(
  question: string,
  language: string = "English",
  conversationHistory: { role: string; text: string }[] = []
): Promise<string> {
  await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

  if (process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
    try {
      const { GoogleGenerativeAI } = await import("@google/generative-ai");
      const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const res = await model.generateContent(
        `You are a skin health assistant. Answer in ${language} in 2-3 sentences. End with reminder to consult a doctor. Question: ${question}`
      );
      return res.response.text().trim();
    } catch { /* fall through */ }
  }

  const q = question.toLowerCase();
  if (q.includes("acne")) return "Acne is caused by clogged pores from oil and dead skin cells. Use salicylic acid cleanser and benzoyl peroxide gel. Always consult a dermatologist for persistent acne.";
  if (q.includes("eczema")) return "Eczema causes dry itchy inflamed skin. Use fragrance-free moisturizers and avoid triggers like harsh soaps. A dermatologist can prescribe appropriate treatment.";
  if (q.includes("psoriasis")) return "Psoriasis is an autoimmune condition causing silvery scaly patches. It requires medical management with topical or systemic treatments. Please see a dermatologist.";
  if (q.includes("fungal")) return "Fungal infections need antifungal creams applied consistently for 4 weeks. Keep the area dry and clean. See a doctor if it does not improve in 2 weeks.";
  if (q.includes("ayurvedic") || q.includes("natural")) return "Natural remedies like neem, turmeric, aloe vera, and coconut oil can complement medical treatment. However always consult a doctor before stopping prescribed medicines.";
  return "I can help with questions about skin conditions like acne, eczema, psoriasis, fungal infections, and more. For accurate diagnosis always consult a qualified dermatologist.";
}


