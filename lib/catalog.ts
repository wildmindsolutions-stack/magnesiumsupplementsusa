import type { Product } from './types';

// Product data copied from adityachemicals.in (Adityachemicalsweb/data/products.ts).
// Do not add claims here that are not on the main site. Regenerate with "npm run sync" (scripts/sync-catalog.mjs)
// when the main site's data changes. Corrections made to the source: spelling typos, garbled formulas,
// features split across bullets rejoined, and notes accidentally pasted into lists removed.
// The four creatine salts and L-Carnitine L-Aspartate use general lab photos from the main site, because the main
// site shows another product's picture for them (Magnesium Creatine and Glycine).

export const catalog: Product[] = [
  {
    "slug": "magnesium-taurate",
    "sourceSlug": "magnesium-taurinate",
    "name": "Magnesium Taurate",
    "altNames": [
      "Magnesium Taurinate"
    ],
    "category": "Magnesium (Chelated Minerals)",
    "cas": "334824-43-0 / 92785-94-9",
    "formula": "C₄H₁₂MgN₂O₆S₂",
    "iupac": "Magnesium;2-aminoethanesulfonate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white powder"
      },
      {
        "label": "Magnesium (w/w)",
        "value": "8.0% to 10.3%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Magnesium taurinate (often referred to as magnesium taurate) is a highly specialized organo-mineral complex designed primarily for cardiovascular and neurological applications.",
    "description": "Magnesium taurinate (often referred to as magnesium taurate) is a highly specialized organo-mineral complex designed primarily for cardiovascular and neurological applications. It is formed by chemically bonding elemental magnesium with taurine, a sulfur-containing amino acid (amino sulfonic acid) that plays a critical role in cellular osmotic regulation and ion transport.",
    "features": [
      {
        "title": "Dual-Action Cardiovascular Support",
        "text": "Vascular Tone: Both act as natural calcium channel blockers, relaxing blood vessels to support healthy blood pressure. Heart Rhythm: Taurine regulates potassium currents and stabilizes heart cell membranes, complementing magnesium's role in maintaining steady cardiac rhythms."
      },
      {
        "title": "Amino Acid Bioavailability",
        "text": "Bypasses inefficient mineral channels by using specialized intestinal amino acid pathways, ensuring maximum absorption and higher blood magnesium levels."
      },
      {
        "title": "Blood-Brain Barrier Penetration",
        "text": "Taurine acts as a carrier molecule, easily guiding magnesium across the blood-brain barrier to calm excitotoxicity and protect neural pathways."
      },
      {
        "title": "Superior GI Tolerance: No Laxative Effect",
        "text": "Highly stable and cleanly absorbed, leaving no unreacted magnesium in the gut to draw water. This completely avoids cramping, gas, or loose stools."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-taurate.jpg"
  },
  {
    "slug": "magnesium-creatine",
    "sourceSlug": "magnesium-creatinine-2",
    "name": "Magnesium Creatine",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "290357-35-6",
    "formula": "C₈H₁₆MgN₆O₄",
    "iupac": "Magnesium;2-[carbamimidoyl(methyl)amino]acetate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white powder"
      },
      {
        "label": "Assay",
        "value": "NLT 7.0%"
      },
      {
        "label": "Creatine",
        "value": "NLT 90.0%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Magnesium creatine is a specialized organo-mineral compound engineered primarily for sports nutrition, strength conditioning, and cellular energy metabolism.",
    "description": "Magnesium creatine is a specialized organo-mineral compound engineered primarily for sports nutrition, strength conditioning, and cellular energy metabolism. Unlike standard physical blends of magnesium and creatine, this ingredient represents a fully reacted molecule where elemental magnesium is chemically bound to the organic ergogenic compound creatine.",
    "features": [
      {
        "title": "Dual-Mechanism ATP Resynthesis",
        "text": "The Creatine Role: It provides the raw substrate necessary for phosphocreatine storage, allowing rapid donation of a phosphate group to turn ADP back into active ATP during high-intensity, short-duration anaerobic exercise. The Magnesium Role: ATP cannot function or be synthesized independently; it must exist as a magnesium-ATP complex to be biologically active. By delivering both elements simultaneously, the molecule ensures that newly resynthesized ATP is immediately stabilized and functional."
      },
      {
        "title": "Mitigation of GI Distress: Smooth Digestion",
        "text": "Unabsorbed free creatine particles in the gut draw water, causing cramping and diarrhea. The high stability and absorption rate of this chelate leave no unreacted particles behind, ensuring excellent gut comfort."
      },
      {
        "title": "Mitigation of Muscle Cramping & Fasciculations",
        "text": "Beyond just protecting the creatine, the bioavailable magnesium acts directly at the neuromuscular junction. It regulates calcium influx into muscle cells, directly preventing the cramping and involuntary twitching (fasciculations) often reported by heavy creatine users."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-creatine.jpg"
  },
  {
    "slug": "magnesium-bisglycinate",
    "sourceSlug": "magnesium-bis-glycinate",
    "name": "Magnesium Bis Glycinate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "14783-68-7",
    "formula": "C₄H₈MgN₂O₄",
    "iupac": "Magnesium bis(aminoacetate)",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white powder"
      },
      {
        "label": "Magnesium content (on dried basis)",
        "value": "13.8%–15.0% w/w"
      },
      {
        "label": "Glycine (on dried basis)",
        "value": "NLT 80%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Our fully reacted Magnesium Bisglycinate chelated —is a premium, high-quality form of magnesium designed for maximum results.",
    "description": "Our fully reacted Magnesium Bisglycinate chelated —is a premium, high-quality form of magnesium designed for maximum results. our magnesium is naturally bonded with amino acids. This makes it incredibly easy for your body to absorb and 100% gentle on your stomach. It has a Superior Bioavailability. magnesium glycinate is a premium organo-mineral compound widely considered the gold standard for magnesium supplementation. It consists of one elemental magnesium ion chemically bound (chelated) to two molecules of glycine, the simplest amino acid.",
    "features": [
      {
        "title": "Superior Bioavailability via Peptide Pathways",
        "text": "Magnesium bisglycinate utilizes intestinal peptide pathways (PEPT1) for absorption, avoiding pH degradation and mineral competition to deliver significantly higher cellular uptake than inorganic magnesium."
      },
      {
        "title": "Exceptional Gastrointestinal Tolerance",
        "text": "Unlike inorganic salts, stable magnesium bisglycinate bypasses standard ion channels and avoids mineral competition by utilizing intestinal peptide pathways (PEPT1) for absorption. This unique metabolic route ensures significantly higher cellular uptake without relying on stomach acid breakdown."
      },
      {
        "title": "Synergistic Calming & Neurological Profile",
        "text": "he glycine ligand crosses the blood-brain barrier to promote GABA release and inhibit NMDA receptors. This dual action with magnesium provides targeted support for sleep, stress, anxiety, and muscle relaxation"
      },
      {
        "title": "High Chemical Stability",
        "text": "As a stable, fully reacted heterocyclic ring, this true chelate prevents magnesium from binding with dietary phytates, oxalates, or tannins, protecting the mineral from being blocked or wasted in the digestive tract."
      },
      {
        "title": "Excellent Formulation Stability",
        "text": "True chelates are chemically neutral and highly stable. Because they do not easily react with other ingredients (like vitamins C or B), they prevent degradation, off-flavors, and color changes—significantly extending your product's shelf-life."
      },
      {
        "title": "Reliable Compressibility",
        "text": "Unlike abrasive, unchelated mineral mixes, a fully chelated bis glycinate features a unique crystalline structure that binds beautifully under pressure. This ensures a smoother manufacturing run with less machine friction and fewer tablet defects like capping or laminating."
      },
      {
        "title": "The Ultimate GLP-1 Combination Support",
        "text": "Magnesium Bis glycinate Chelate mimics a protein to glide past your slowed stomach, safely relieving GLP-1 constipation without causing nausea or cramping. Once absorbed, it splits to instantly stop the leg cramps caused by rapid weight loss while calming your brain for deep sleep."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-bisglycinate.jpg"
  },
  {
    "slug": "magnesium-citrate",
    "sourceSlug": "magnesium-citrate",
    "name": "Magnesium Citrate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "59-51-8",
    "formula": "C₁₂H₁₀Mg₃O₁₄",
    "iupac": "Trimagnesium 2-hydroxypropane-1,2,3-tricarboxylate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White or almost white, fine, slightly hygroscopic Crystalline powder"
      },
      {
        "label": "Assay",
        "value": "15.0% to 16.5%"
      },
      {
        "label": "Storage",
        "value": "Preserve in non-metallic, airtight container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Aditya chemicals offers magnesium citrate a magnesium salt of citric acid widely recognized for its excellent bioavailability.",
    "description": "Aditya chemicals offers magnesium citrate a magnesium salt of citric acid widely recognized for its excellent bioavailability. It is used in various nutraceutical & dietary supplement applications, particularly in formulations promoting digestive, muscular, & metabolic health. Aditya chemical’s magnesium citrate is a trusted choice among industry professionals for its high-quality consistency, and formulation versatility.",
    "features": [
      {
        "title": "Acid-Reactive Gastric Dissolution",
        "text": "Reacting smoothly with gastric HCl upon ingestion to release highly bioavailable free magnesium ions in the upper GI tract."
      },
      {
        "title": "Excellent Solid Dosage Stability",
        "text": "Features a highly reliable crystalline structure that resists moisture absorption from the air, preventing clumping and ensuring high stability during dry blending processes."
      },
      {
        "title": "Low Chemical Reactivity in Dry Mixes",
        "text": "Prevents premature chemical or degradation reactions when blended with water-sensitive vitamins or active botanicals in a dry matrix."
      },
      {
        "title": "Neutral, Clean Taste Profile",
        "text": "Because it does not dissolve instantly on the tongue, it completely avoids the bitter, astringent metallic taste common to highly soluble salts, making it very easy to flavour."
      },
      {
        "title": "Superior Powder Flow & Processing",
        "text": "Offers a predictable particle flow that resists caking, guaranteeing perfect mass uniformity and smooth running during high-speed encapsulation and tableting."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-citrate.jpg"
  },
  {
    "slug": "magnesium-malate",
    "sourceSlug": "magnesium-malate",
    "name": "Magnesium Malate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "869-06-7",
    "formula": "C₄H₄MgO₅",
    "iupac": "Magnesium (2+) 2-hydroxybutanedioate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white fine powder"
      },
      {
        "label": "Assay",
        "value": "14.3% to 15.8%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Aditya chemicals offers magnesium malate a compound formed from magnesium and malic acid, offering excellent bioavailability and gastrointestinal tolerance.",
    "description": "Aditya chemicals offers magnesium malate a compound formed from magnesium and malic acid, offering excellent bioavailability and gastrointestinal tolerance. It is often included in nutraceutical and food formulations targeting energy production, muscle recovery, and metabolic health. Aditya chemical’s magnesium malate is a trusted raw material known for its consistent high quality, optimal particle size and density, and superior compatibility with various delivery formats.",
    "features": [
      {
        "title": "The Fibromyalgia & Fatigue Benchmark",
        "text": "Plays a vital role in the mitochondrial malate-aspartate shuttle, clinically favored for easing muscle pain, tenderness, and exhaustion associated with chronic fatigue."
      },
      {
        "title": "Prolonged Muscle Endurance",
        "text": "Actively helps clear lactic acid buildup from muscle tissues during physical exertion, drastically reducing muscle cramps and post-workout soreness."
      },
      {
        "title": "Precise Elemental Yield",
        "text": "Delivers a highly predictable, stable payload of ~14.3 % to 15.8 % elemental magnesium in its premium crystalline matrix."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-malate.jpg"
  },
  {
    "slug": "magnesium-gluconate",
    "sourceSlug": "magnesium-gluconate",
    "name": "Magnesium Gluconate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "3632-91-5",
    "formula": "C₁₂H₂₂MgO₁₄",
    "iupac": "magnesium bis((2R,3S,4R,5R)-2,3,4,5,6-pentahydroxyhexanoate)",
    "specs": [
      {
        "label": "Appearance",
        "value": "Colorless crystals or white powder/granules; odorless and tasteless"
      },
      {
        "label": "Assay",
        "value": "98.0% – 102.0%"
      },
      {
        "label": "Storage",
        "value": "Preserve in well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Aditya chemical’s magnesium gluconate is a highly bioavailable mineral supplement praised for its superior absorption and gentle, stomach-friendly profile.",
    "description": "Aditya chemical’s magnesium gluconate is a highly bioavailable mineral supplement praised for its superior absorption and gentle, stomach-friendly profile. Ideal for nutraceuticals, pharmaceuticals, and functional foods, it corrects deficiencies without the digestive discomfort common with other magnesium salts.",
    "features": [
      {
        "title": "Dietary Supplement",
        "text": "Boosts magnesium levels to treat or prevent deficiency; available in oral tablets, capsules, powders, and liquids."
      },
      {
        "title": "Nutritional Fortification",
        "text": "Added to foods and beverages to boost magnesium levels and help people meet their daily dietary requirements."
      },
      {
        "title": "Pharmaceutical Formulations",
        "text": "Used in oral medications for mild magnesium deficiency and intravenous (IV) solutions for severe cases."
      },
      {
        "title": "Sports Nutrition",
        "text": "Included in energy bars and drinks to support muscle function, electrolyte balance, and athletic recovery."
      },
      {
        "title": "Cosmetics & Personal Care",
        "text": "Added to skin and hair products to boost hydration, conditioning, and overall skin health."
      },
      {
        "title": "Medicinal Uses",
        "text": "Used in alternative medicine to help manage muscle cramps, migraines, high blood pressure, and PMS symptoms."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-gluconate.jpg"
  },
  {
    "slug": "magnesium-lactate",
    "sourceSlug": "magnesium-lactate",
    "name": "Magnesium Lactate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "18917-93-6 (dihydrate)",
    "formula": "C₆H₁₀MgO₆·2H₂O (dihydrate)",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to almost white crystalline or granular powder"
      },
      {
        "label": "Assay",
        "value": "98.0% to 102.0% (on dried basis)"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Magnesium lactate is a gentle, efficiently absorbed magnesium salt widely recognized for its excellent tolerability and metabolic support.",
    "description": "Magnesium lactate is a gentle, efficiently absorbed magnesium salt widely recognized for its excellent tolerability and metabolic support. It is valued in nutraceutical, dietary, and functional health formulations for its role in muscle function, electrolyte balance, and energy production. Aditya chemical’s magnesium lactate is ensuring flexibility for various dosage forms and compatibility with tablets, capsules, liquids, beverages, and powdered blends. With reliable purity, superior stability, and consistent performance, it remains a preferred choice for premium-quality magnesium formulations.",
    "features": [
      {
        "title": "Exceptional GI Delicacy",
        "text": "It stands out as one of the most naturally gentle organic salts on the human digestive tract, making it the preferred choice for sustained-release pharmaceutical tablets or patients requiring high chronic dosing."
      },
      {
        "title": "Fortification Staple",
        "text": "Extensively utilized in food, infant formula, and beverage fortification due to its smooth flavor profile and neutral impact on product mouthfeel."
      },
      {
        "title": "Elemental Yield",
        "text": "Provides ~12% elemental magnesium in its dihydrate form."
      },
      {
        "title": "Gentle on the Stomach",
        "text": "It is highly bioavailable and exceptionally gentle on the digestive tract, minimizing the laxative side effects common with other magnesium forms."
      },
      {
        "title": "Ideal for Sustained Release",
        "text": "Because of its smooth, steady absorption rate, it is the industry standard for long-lasting, time-released pharmaceutical tablets and chronic high dosing."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-lactate.jpg"
  },
  {
    "slug": "magnesium-orotate",
    "sourceSlug": "magnesium-orotate-2",
    "name": "Magnesium Orotate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "34717-03-8",
    "formula": "C₁₀H₆MgN₄O₈",
    "iupac": "Magnesium;2,4-dioxo-(1H)-pyrimidine-6-carboxylate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to almost white crystalline powder"
      },
      {
        "label": "Assay",
        "value": "98.0% to 101.0%"
      },
      {
        "label": "Magnesium content (w/w)",
        "value": "NLT 6.0% w/w"
      },
      {
        "label": "Storage",
        "value": "Store in a well-closed container"
      }
    ],
    "shelfLife": "3 Years",
    "summary": "Aditya chemicals offers high-purity magnesium orotate, a highly bioavailable mineral complex formed from magnesium & orotic acid.",
    "description": "Aditya chemicals offers high-purity magnesium orotate, a highly bioavailable mineral complex formed from magnesium & orotic acid. Recognized for its superior absorption & role in supporting cellular energy production, cardiovascular function, & healthy metabolism, magnesium orotate is widely used in advanced nutraceutical formulations. Produced under stringent quality standards, aditya chemical’s magnesium orotate ensures exceptional consistency, purity, & performance for global supplement, functional nutrition.",
    "features": [
      {
        "title": "Myocardial Tissue Affinity",
        "text": "Orotic acid acts as an exceptional vehicle, carrying magnesium deeply into compromised myocardial (heart muscle) cells. It supports the synthesis of glycogen and ATP stores within cardiac tissue under stress"
      },
      {
        "title": "Supports heart health",
        "text": "Magnesium orotate is often used to support heart function and muscle health, making it popular in supplements aimed at cardiovascular wellness."
      },
      {
        "title": "Energy production",
        "text": "Plays a role in the production of ATP, the body’s primary energy source"
      },
      {
        "title": "Bone health supplements",
        "text": "Magnesium plays a critical role in bone health, and Magnesium Orotate is often used in formulations designed to support strong bones and prevent osteoporosis."
      },
      {
        "title": "Sports nutrition",
        "text": "Due to its ability to aid in muscle recovery and reduce cramps, Magnesium Orotate is popular in sports nutrition supplements aimed at athletes and active individuals."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-orotate.jpg"
  },
  {
    "slug": "magnesium-pidolate",
    "sourceSlug": "magnesium-pidolate",
    "name": "Magnesium L-Pidolate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "62003-27-4",
    "formula": "C₁₀H₁₂N₂O₆Mg",
    "iupac": "Magnesium bis[(2S)-5-oxopyrrolidine-2-carboxylate]",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off white fine powder"
      },
      {
        "label": "Assay",
        "value": "8.0 % to 9.5 % (as Mg.) (on dried basis) w/w"
      },
      {
        "label": "Storage",
        "value": "Preserve in well closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Magnesium pidolate, a compound where magnesium is chelated with pidolic acid (also known as pyroglutamic acid), unlike other magnesium salts, its unique chemical structure allows for enhanced bioavailability and physiological activity, making it a preferred choice in various therapeutic applications.",
    "description": "Magnesium pidolate, a compound where magnesium is chelated with pidolic acid (also known as pyroglutamic acid), unlike other magnesium salts, its unique chemical structure allows for enhanced bioavailability and physiological activity, making it a preferred choice in various therapeutic applications. One of the standout features of magnesium pidolate is its superior bioavailability compared to other magnesium compounds. Bioavailability refers to the proportion of a nutrient digested, absorbed, and made available for the body. Its high bioavailability means that it can be more efficiently utilized by the body, enhancing its therapeutic effects",
    "features": [
      {
        "title": "Neurological & Cellular Penetration",
        "text": "Pyroglutamate utilizes highly efficient active transport systems. It possesses a profound affinity for crossing the blood-brain barrier and quickly accessing intracellular environments, which makes it remarkably rapid at restoring systemic magnesium deficits."
      },
      {
        "title": "Headache & Neuro-Prophylaxis",
        "text": "its fast-acting efficacy in reducing the intensity, duration, and overall frequency of migraines and tension headaches."
      },
      {
        "title": "Stable Elemental Yield",
        "text": "Delivers a highly reliable, premium 8.0% to 9.5 % elemental magnesium payload, ensuring exact dosing for high-end neurological and cognitive formulations."
      },
      {
        "title": "Ultimate Bioavailability Kinetics",
        "text": "Formulated to maximize cellular uptake, Magnesium Pidolate utilizes specialized active transport pathways to deliver superior and rapid absorption compared to traditional mineral salts."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-pidolate.jpg"
  },
  {
    "slug": "magnesium-succinate",
    "sourceSlug": "magnesium-succinate-2",
    "name": "Magnesium Succinate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "556-32-1",
    "formula": "C₄H₄MgO₄",
    "iupac": "Magnesium butanedioate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to almost white hygroscopic powder"
      },
      {
        "label": "Magnesium content (w/w)",
        "value": "NLT 17.00%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Our magnesium succinate a stable, bioavailable form of magnesium chelated with succinic acid.",
    "description": "Our magnesium succinate a stable, bioavailable form of magnesium chelated with succinic acid. It is widely used in formulations focused on metabolic balance, cellular energy cycles, and oxidative stress management. Aditya chemical’s magnesium succinate is a globally trusted ingredient, manufactured with strict quality standards to meet the requirements of advanced nutraceutical, dietary ingredients, food and pharmaceutical applications.",
    "features": [
      {
        "title": "Cellular Energy Kinetics",
        "text": "Because succinate bypasses the initial rate-limiting steps of the Krebs cycle, entering directly via complex II (succinate dehydrogenase), this form is exceptionally efficient for revitalizing mitochondrial ATP production."
      },
      {
        "title": "Targeted Metabolic Support",
        "text": "Ideal for premium formulations focusing on cellular energy, fatigue recovery, metabolic balance, and muscle wellness."
      },
      {
        "title": "Stress & Oxidative Support",
        "text": "Aids the body during periods of physical exhaustion by supporting stress reduction pathways and assisting in cellular antioxidant management. Suitable for tablets, capsules, and effervescent powders."
      },
      {
        "title": "Excellent Formulation Versatility",
        "text": "Possesses a highly stable crystalline matrix making it perfectly suited for manufacturing high-quality tablets, standard capsules, and fast-dissolving effervescent powders."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-succinate.jpg"
  },
  {
    "slug": "magnesium-fumarate",
    "sourceSlug": "magnesium-fumarate",
    "name": "Magnesium Fumarate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "7704-71-4",
    "formula": "C₄H₂MgO₄",
    "iupac": "Magnesium;(E)-but-2-enedioate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white fine powder"
      },
      {
        "label": "Assay",
        "value": "NLT 17.0%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Magnesium fumarate is a highly bioavailable mineral salt used to prevent deficiency, support bone density, and aid in muscle and nerve function.",
    "description": "Magnesium fumarate is a highly bioavailable mineral salt used to prevent deficiency, support bone density, and aid in muscle and nerve function. It provides two essential components: elemental magnesium and fumaric acid, the latter being a cellular metabolite that assists the body's energy production cycles.",
    "features": [
      {
        "title": "Mitochondrial Energy Resiliency",
        "text": "Enters the cellular Krebs cycle directly to maintain ATP energy production and cell homeostasis during metabolic stress or low-oxygen conditions."
      },
      {
        "title": "Superior Industrial Stability",
        "text": "A highly stable, non-hygroscopic powder that resists clumping, ensuring an exceptional shelf life and smooth running through high-speed tableting machinery."
      },
      {
        "title": "High Elemental Payload",
        "text": "Delivers a powerful ~ 17.0% elemental magnesium yield, allowing formulators to hit therapeutic targets with smaller capsule sizes or lower tablet weights."
      },
      {
        "title": "Rapid Gastrointestinal Dissolution",
        "text": "Dissolves rapidly upon contact with stomach acid, ensuring the free magnesium ions are quickly freed up for fast systemic absorption in the upper digestive tract."
      },
      {
        "title": "Anti-Stress & Fatigue Formulations",
        "text": "Ideal for premium therapeutic products targeting physical exhaustion, fibromyalgia support, and chronic fatigue recovery."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-fumarate.jpg"
  },
  {
    "slug": "magnesium-aspartate",
    "sourceSlug": "magnesium-aspartate",
    "name": "Magnesium Aspartate",
    "category": "Magnesium (Chelated Minerals)",
    "cas": "72231-13-1",
    "formula": "C₈H₁₂MgN₂O₈·2H₂O",
    "iupac": "Magnesium; (3S)-3-amino-4-hydroxy 4-oxobutanoate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White or almost white crystalline powder or colorless crystals"
      },
      {
        "label": "Assay",
        "value": "98.0% to 102.0%"
      },
      {
        "label": "Storage",
        "value": "Preserve in well closed container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Aditya chemicals offers magnesium aspartate a mineral compound formed from magnesium and aspartic acid known for its superior absorption and bioavailability, it is commonly used in advanced nutraceutical and dietary and food formulations.",
    "description": "Aditya chemicals offers magnesium aspartate a mineral compound formed from magnesium and aspartic acid known for its superior absorption and bioavailability, it is commonly used in advanced nutraceutical and dietary and food formulations. Aditya chemical’s magnesium aspartate is trusted by formulators for its consistent high quality and reliable performance across a wide range of nutritional applications where effective magnesium delivery is essential.",
    "features": [
      {
        "title": "Nutritional Supplement",
        "text": "Prevents deficiencies causing muscle cramps, fatigue, and nerve issues."
      },
      {
        "title": "Skin Care Products",
        "text": "Hydrates, soothes, and supports natural skin repair in anti-aging creams."
      },
      {
        "title": "Chelating Agent",
        "text": "Stabilizes metal ions to prevent unwanted reactions in water and metal treatment."
      },
      {
        "title": "Anti-Fatigue Agent",
        "text": "Relaxes sore muscles and relieves stress in bath salts and recovery lotions."
      },
      {
        "title": "Synergistic Effects",
        "text": "Combines magnesium and aspartic acid to optimize cellular and metabolic functions."
      },
      {
        "title": "Energy Production Support",
        "text": "Powers ATP (the body's energy molecule) to combat fatigue."
      },
      {
        "title": "Muscle Function Benefits",
        "text": "Regulates muscle contraction and relaxation to stop spasms and cramps."
      },
      {
        "title": "Nervous System Support",
        "text": "Aids neurotransmission to regulate nerve impulses, reducing stress & anxiety."
      }
    ],
    "applications": [],
    "image": "/img/products/magnesium-aspartate.jpg"
  },
  {
    "slug": "creatine-malate",
    "sourceSlug": "creatine-malate",
    "name": "Creatine Malate",
    "category": "Creatine (Chelated Minerals)",
    "cas": "686351-75-7",
    "formula": "C₈H₁₅N₃O₇",
    "iupac": "2-(Carbamimidoyl(methyl)amino)acetic acid; 2-hydroxybutanedioic acid",
    "specs": [
      {
        "label": "Appearance",
        "value": "Fine, white crystalline powder"
      },
      {
        "label": "Assay",
        "value": "98.0% to 102.0%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 years",
    "summary": "Creatine malate is a compound formed by the combination of creatine, a naturally occurring amino acid derivative, and malic acid, which is involved in the Krebs cycle and energy production.",
    "description": "Creatine malate is a compound formed by the combination of creatine, a naturally occurring amino acid derivative, and malic acid, which is involved in the Krebs cycle and energy production. This substance is often used as a dietary supplement, particularly among athletes and bodybuilders, Creatine malate is believed to offer advantages over other forms of creatine, such as improved solubility and absorption, which may lead to better bioavailability.",
    "features": [
      {
        "title": "Dual-Mechanism ATP Support",
        "text": "The Creatine Role: It provides the raw substrate necessary for phosphocreatine storage, allowing rapid donation of a phosphate group to turn ADP back into active ATP during high-intensity, short-duration anaerobic exercise. The Malate Role: Malate is involved in the energy-producing Krebs cycle, supporting cellular energy metabolism and helping complement creatine’s role in performance nutrition."
      },
      {
        "title": "Superior Cellular Absorption",
        "text": "The ester-like chemical bond with malic acid significantly improves the compound's stability in the stomach’s acidic environment and enhances intestinal permeability."
      },
      {
        "title": "Improved Solubility and Mixability",
        "text": "This form is known for good water solubility, making it convenient for powder blends, pre-workouts, and flavored supplement products."
      },
      {
        "title": "Supports Training Recovery",
        "text": "By helping maintain energy availability during intense exercise, it is often positioned as an ingredient for workout support and recovery-focused products."
      },
      {
        "title": "Minimal Water Retention",
        "text": "Unlike standard monohydrate, creatine malate is absorbed more efficiently by muscle tissues, drastically reducing extracellular water retention (subcutaneous bloating). This makes it highly favored by athletes trying to maintain strict weight classes."
      }
    ],
    "applications": [],
    "image": "/img/scenes/supplements-1.jpg"
  },
  {
    "slug": "creatine-citrate",
    "sourceSlug": "creatine-citrate",
    "name": "Creatine Citrate",
    "category": "Creatine (Chelated Minerals)",
    "cas": "177024-62-3",
    "formula": "C₁₀H₁₇N₃O₉",
    "iupac": "2-(1-methylguanidino)acetic acid; 2-hydroxypropane-1,2,3-tricarboxylic acid.",
    "specs": [
      {
        "label": "Appearance",
        "value": "Fine, white crystalline powder"
      },
      {
        "label": "Creatine content",
        "value": "66.50% ~ 67.50%"
      },
      {
        "label": "Citrate content",
        "value": "32.50% ~ 33.50%"
      },
      {
        "label": "pH (5% solution)",
        "value": "2.0 ~ 4.0"
      }
    ],
    "shelfLife": "5 years",
    "summary": "Creatine Citrate is a compound that combines creatine and citric acid.",
    "description": "Creatine Citrate is a compound that combines creatine and citric acid. It is commonly used as a dietary supplement in sports nutrition due to its potential benefits in enhancing athletic performance and muscle strength",
    "features": [
      {
        "title": "Gastric Comfort & Bioavailability",
        "text": "Because it completely dissolves prior to ingestion, it minimizes the osmotic draw of water into the intestinal lumen. This highly reduces common side effects like stomach cramping and bloating."
      },
      {
        "title": "Acidic Stability",
        "text": "The built-in citric acid acts as a natural buffer, slightly lowering the pH of the solution, which can help stabilize the creatine molecule in liquids before consumption."
      },
      {
        "title": "Nutraceuticals & Sports Supplements",
        "text": "Used in premium pre-workout powders, intra-workout mixes, and effervescent recovery tablets where instant solubility and transparency of liquid are required."
      },
      {
        "title": "Functional Foods & Beverages",
        "text": "Incorporated into ready-to-drink (RTD) fitness beverages, wellness shots, and fortified food formulations where standard creatine would precipitate out and ruin product texture."
      },
      {
        "title": "Muscular Dystrophies & Atrophy",
        "text": "To support muscle preservation."
      }
    ],
    "applications": [],
    "image": "/img/scenes/supplements-3.jpg"
  },
  {
    "slug": "creatine-gluconate",
    "sourceSlug": "creatine-gluconate",
    "name": "Creatine Gluconate",
    "category": "Creatine (Chelated Minerals)",
    "cas": "306274-45-3",
    "formula": "C₆H₁₁O₇·C₄H₁₀N₃O₂",
    "iupac": "2-[carbamimidoyl(methyl)amino]acetic acid; (2R,3S,4R,5R)-2,3,4,5,6-pentahydroxyhexanoic acid",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white crystalline powder"
      },
      {
        "label": "pH",
        "value": "5.0 to 7.0 (in 1% aqueous solution)"
      },
      {
        "label": "Assay",
        "value": "≥ 99.0% (on dried basis)"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed, moisture-proof container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Aditya Chemicals offers premium-grade Creatine Gluconate, a sophisticated compound formed by bonding creatine with gluconic acid.",
    "description": "Aditya Chemicals offers premium-grade Creatine Gluconate, a sophisticated compound formed by bonding creatine with gluconic acid. This innovative ingredient is engineered for rapid absorption, superior solubility, and enhanced cellular transport. It is a preferred choice for advanced sports nutrition, high-intensity performance supplements, and cognitive health formulations. Aditya Chemical’s Creatine Gluconate stands out as a trusted raw material, characterized by its consistent high quality, excellent powder flow, and superior compatibility with diverse delivery formats, including pre-workout powders and ready-to-drink beverages.",
    "features": [
      {
        "title": "Optimized Cellular Transport",
        "text": "Leverages the unique properties of gluconic acid to facilitate the efficient entry of creatine into muscle cells, potentially utilizing insulin-dependent pathways to maximize saturation without the need for high-glycemic sugar spikes."
      },
      {
        "title": "Superior Cellular Hydration & Power",
        "text": "Promotes ideal intracellular fluid balance, providing the necessary environment for peak muscle volumization, explosive strength output, and increased work capacity during strenuous training."
      },
      {
        "title": "High-Solubility Performance",
        "text": "Designed for excellent water solubility, ensuring rapid dispersion and assimilation. This characteristic minimizes the common digestive discomfort often associated with traditional creatine forms, making it ideal for comfortable, high-potency dosing."
      },
      {
        "title": "Enhanced Metabolic Flux",
        "text": "Gluconate acts as a metabolic intermediate that helps maintain steady energy levels, allowing for more consistent performance output throughout prolonged high-intensity training cycles."
      },
      {
        "title": "Improved Taste and Palatability",
        "text": "Due to its superior solubility and cleaner taste profile, it requires less artificial masking in flavored RTDs (Ready-to-Drink) and powdered drink mixes compared to grit-prone alternatives."
      },
      {
        "title": "Minimal Gastrointestinal Stress",
        "text": "By providing a highly soluble, bioavailable complex, it significantly reduces the likelihood of osmotic bloating or cramping, ensuring a more comfortable experience for sensitive users."
      },
      {
        "title": "High-Potency Formulation Efficiency",
        "text": "Its stable molecular structure allows for the creation of concentrated, multi-ingredient performance blends without compromising the integrity or solubility of the final product."
      }
    ],
    "applications": [],
    "image": "/img/scenes/supplements-2.jpg"
  },
  {
    "slug": "creatine-orotate",
    "sourceSlug": "creatine-orotate",
    "name": "Creatine Orotate",
    "category": "Creatine (Chelated Minerals)",
    "cas": "768386-54-5",
    "formula": "C₉H₁₃N₅O₆",
    "iupac": "2-(1-methylguanidino)acetic acid; 2,6-dioxo-1,3-dihydropyrimidine-4-carboxylic acid",
    "specs": [
      {
        "label": "Appearance",
        "value": "White crystalline powder"
      },
      {
        "label": "Assay",
        "value": "≥ 99.0% (on dried basis)"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed, light-resistant container"
      }
    ],
    "shelfLife": "5 Years",
    "summary": "Aditya Chemicals offers premium-grade Creatine Orotate is the orotate salt of creatine, a specialized complex formed by bonding creatine with orotic acid (Vitamin B13).",
    "description": "Aditya Chemicals offers premium-grade Creatine Orotate is the orotate salt of creatine, a specialized complex formed by bonding creatine with orotic acid (Vitamin B13). This innovative combination is designed to bridge the gap between traditional phosphocreatine replenishment and enhanced nucleic acid metabolism. It is highly valued in elite sports nutrition and longevity-focused nutraceuticals for supporting sustained energy, structural muscle integrity, and metabolic efficiency. Aditya Chemical’s Creatine Orotate is a trusted raw material known for its consistent high purity, excellent stability in complex formulations, and superior physiological integration.",
    "features": [
      {
        "title": "Synergistic Metabolic Power",
        "text": "Combines creatine’s muscle-power benefits with orotic acid, a key nucleotide precursor that drives cellular regeneration and energy efficiency."
      },
      {
        "title": "Enhanced Structural Integrity",
        "text": "Supports the preservation of cellular machinery, offering a next-generation choice for performance longevity and structural recovery."
      },
      {
        "title": "Optimized Absorption Kinetics",
        "text": "Ensures high stability across the gastrointestinal tract for targeted muscle uptake while minimizing osmotic digestive distress."
      },
      {
        "title": "Superior Cellular Volumization",
        "text": "Maintains healthy intracellular osmotic pressure to enhance muscle fullness and hydration, optimizing the power-to-weight ratio."
      },
      {
        "title": "Mitochondrial Support",
        "text": "Leverages orotic acid as a key mediator in mitochondrial health, sustaining high-intensity ATP production for longer durations"
      },
      {
        "title": "Formulation Stability",
        "text": "Resists degradation in powder form and throughout manufacturing, guaranteeing a precise, full-potency dose in the final product."
      },
      {
        "title": "Enhanced Bio-availability Pathway",
        "text": "Utilizes independent transport mechanisms to bypass digestive competition, ensuring a highly consistent plasma concentration curve."
      }
    ],
    "applications": [],
    "image": "/img/scenes/pharma-2.jpg"
  },
  {
    "slug": "l-carnitine-l-tartrate",
    "sourceSlug": "l-carnitine-l-tartrate-ih",
    "name": "L-Carnitine L-Tartrate",
    "category": "Amino Acids and Derivatives",
    "cas": "36687-82-8",
    "formula": "C₁₈H₃₆N₂O₁₂",
    "iupac": "Bis[[(R)-3-carboxy-2-hydroxypropyl]trimethylammonium] L-tartrate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white crystalline, highly hygroscopic powder"
      },
      {
        "label": "Assay",
        "value": "NLT 98.0%"
      },
      {
        "label": "L-Carnitine (on anhydrous basis)",
        "value": "67.2% to 69.2 %"
      },
      {
        "label": "L-Tartaric acid (on anhydrous basis)",
        "value": "30.8% to 32.8 %"
      },
      {
        "label": "Storage",
        "value": "Highly hygroscopic powder. Store in a cool, dry place"
      }
    ],
    "shelfLife": "3 years",
    "summary": "Aditya chemical’s L-Carnitine L-Tartrate (LCLT) is a highly bioavailable form of L-carnitine, commonly used as a dietary supplement to support energy production, athletic performance, and recovery.",
    "description": "Aditya chemical’s L-Carnitine L-Tartrate (LCLT) is a highly bioavailable form of L-carnitine, commonly used as a dietary supplement to support energy production, athletic performance, and recovery. It helps transport fatty acids into the mitochondria for energy metabolism, making it popular among athletes and fitness enthusiasts for reducing muscle soreness and enhancing endurance. Additionally, it supports overall metabolic health, fat utilization, & cellular energy balance, contributing to its use in weight management and wellness supplements.",
    "features": [
      {
        "title": "Enhances nutrient absorption & bioavailability",
        "text": "Highly water-soluble due to the tartrate bond, preventing premature breakdown by gut bacteria. This structural stability ensures maximum absorption into the bloodstream."
      },
      {
        "title": "Muscle-Tissue Specificity",
        "text": "Uniquely drawn to skeletal muscle rather than the brain, making it the industry standard for athletic performance and recovery."
      },
      {
        "title": "High Bioavailability",
        "text": "Resists premature breakdown by gut bacteria, ensuring a larger percentage of the active dose safely reaches your muscles."
      },
      {
        "title": "Chronic Fatigue Syndrome",
        "text": "Supports cellular energy metabolism to directly reduce persistent fatigue and improve overall physical stamina."
      },
      {
        "title": "Post-Surgical Recovery",
        "text": "Boosts cellular energy availability to promote faster healing and physical recovery following major surgeries."
      },
      {
        "title": "Cognitive Function & Mental Health",
        "text": "Offers potential applications in improving mental alertness, overall brain health, and supporting neurodegenerative care."
      },
      {
        "title": "Supports hormonal balance",
        "text": "Increases androgen receptor density in muscle cells, making them more sensitive to testosterone. This helps your body utilize natural hormones more effectively for repair."
      }
    ],
    "applications": [],
    "image": "/img/products/l-carnitine-l-tartrate.jpg"
  },
  {
    "slug": "l-carnitine-fumarate",
    "sourceSlug": "l-carnitine-fumarate-ih",
    "name": "L-Carnitine Fumarate",
    "category": "Amino Acids and Derivatives",
    "cas": "90471-79-7",
    "formula": "C₁₁H₁₉NO₇",
    "specs": [
      {
        "label": "Appearance",
        "value": "White to off-white crystalline, highly hygroscopic powder"
      },
      {
        "label": "Assay",
        "value": "Not less than 98.0% on dried basis"
      },
      {
        "label": "L-Carnitine content",
        "value": "58.5 ± 2.0%"
      },
      {
        "label": "Fumaric acid content",
        "value": "41.5 ± 2.0%"
      },
      {
        "label": "Storage",
        "value": "Store in a tightly closed container in a cool, dry place. Handle and dispense only in a humidity-controlled environment"
      }
    ],
    "shelfLife": "3 years",
    "summary": "Aditya Chemical offers a high-quality and stable L-Carnitine fumarate, which is specifically a salt of L- carnitine and fumaric acid, that can be used as a dietary supplement.",
    "description": "Aditya Chemical offers a high-quality and stable L-Carnitine fumarate, which is specifically a salt of L- carnitine and fumaric acid, that can be used as a dietary supplement. It is primarily used for its potential cardiovascular support, endurance enhancement, and involvement in energy production. L-carnitine plays a key role in transporting fatty acids into the mitochondria, where they can be burned for energy",
    "features": [
      {
        "title": "Nutritional additives",
        "text": "Supports fat metabolism and energy production, making it a valuable component in products designed for weight management and athletic performance."
      },
      {
        "title": "Treatment for Fatigue and Metabolic Disorders",
        "text": "Addresses chronic fatigue, hypothyroidism, and muscle disorders by restoring impaired fat metabolism and enhancing mitochondrial cellular function."
      },
      {
        "title": "Anti-Aging & Skin Repair",
        "text": "Boosts collagen production and improves skin elasticity when formulated into advanced anti-aging topical creams and restorative serums."
      },
      {
        "title": "Hair & Scalp Care",
        "text": "Stimulates hair growth, improves follicle health, and reduces localized scalp inflammation and dandruff in hair care treatments."
      },
      {
        "title": "Dual-Action Synergistic Adenosine Triphosphate (ATP) Production",
        "text": "Shuttles long-chain fatty acids into mitochondria for β-oxidation while providing fumaric acid directly to the Krebs cycle for enhanced respiration."
      },
      {
        "title": "Optimized Powder Flow Mechanics",
        "text": "Precipitates into a uniform, non-cohesive crystal shape that resists environmental moisture to ensure smooth, high-speed industrial processing."
      }
    ],
    "applications": [],
    "image": "/img/products/l-carnitine-fumarate.jpg"
  },
  {
    "slug": "l-carnitine-orotate",
    "sourceSlug": "l-carnitine-orotate-2",
    "name": "L-Carnitine Orotate",
    "category": "Amino Acids and Derivatives",
    "cas": "160468-17-7",
    "formula": "C₁₂H₁₉N₃O₇",
    "iupac": "(2R)-3-Carboxy-2-hydroxy-N,N,N-trimethylpropan-1-aminium 1,2,3,6-tetrahydro-2,6-dioxo-4-pyrimidinecarboxylate",
    "specs": [
      {
        "label": "Solubility",
        "value": "Easily soluble in water and ethanol; almost insoluble in acetone or ethyl acetate"
      },
      {
        "label": "Appearance",
        "value": "White to off-white crystalline powder"
      },
      {
        "label": "Assay method",
        "value": "Using High-Performance Liquid Chromatography (HPLC) to quantify the active ingredients, or via Non-Aqueous Titration for raw bulk purity."
      },
      {
        "label": "Storage",
        "value": "Store at room temperature. Protect the product from freezing and excessive heat"
      }
    ],
    "shelfLife": "5 years",
    "grade": "IH",
    "summary": "L-Carnitine Orotate is a specialized carnitine salt that combines the metabolic benefits of L-Carnitine with Orotic Acid.",
    "description": "L-Carnitine Orotate is a specialized carnitine salt that combines the metabolic benefits of L-Carnitine with Orotic Acid. It is widely used in sports nutrition, cardiovascular health, and energy-support formulations, where efficient fatty acid metabolism, cellular energy production, and overall metabolic performance are desired. Its favorable stability and formulation compatibility make it suitable for tablets, capsules, powders, sachets, and functional nutrition products.",
    "features": [],
    "applications": [
      {
        "title": "Sports & Performance Nutrition",
        "text": "Used in sports and performance-oriented nutritional products developed for active lifestyle categories."
      },
      {
        "title": "Daily Wellness Supplements",
        "text": "Suitable for wellness formulations designed for routine nutritional product portfolios."
      },
      {
        "title": "Advanced Nutraceutical Products",
        "text": "Applied across modern nutraceutical developments where formulation flexibility is important."
      },
      {
        "title": "Nutritional Powder & Sachet Formulations",
        "text": "Works effectively in powder blends and convenient single-serve nutritional formats."
      },
      {
        "title": "Capsule & Tablet Manufacturing",
        "text": "Suitable for solid dosage product development due to formulation compatibility."
      },
      {
        "title": "Functional nutrition products",
        "text": "Used in value-added nutritional formulations developed for evolving market needs."
      }
    ],
    "image": "/img/products/l-carnitine-orotate.jpg"
  },
  {
    "slug": "l-carnitine-l-aspartate",
    "sourceSlug": "l-carnitine-l-aspartate",
    "name": "L-Carnitine L-Aspartate",
    "category": "Amino Acids and Derivatives",
    "cas": "20323-95-5",
    "formula": "C₇H₁₅NO₃·C₄H₇NO₄ or C₁₁H₂₂N₂O₇",
    "iupac": "(3R)-3-Hydroxy-4-(trimethylazaniumyl)butanoate; (S)-2-Aminobutanedioate",
    "specs": [
      {
        "label": "Solubility",
        "value": "highly water-soluble and readily dissolves in water at room temperature"
      },
      {
        "label": "Appearance",
        "value": "white, highly water-soluble crystalline powder"
      },
      {
        "label": "Assay",
        "value": "NLT 98.0%"
      },
      {
        "label": "Storage",
        "value": "should be stored in a cool, dry place, ideally at temperatures below 25°C (77°F)"
      }
    ],
    "shelfLife": "5 years",
    "grade": "IH",
    "summary": "L-Carnitine L-Aspartate is a high-quality ingredient designed for sports nutrition and dietary supplement formulations.",
    "description": "L-Carnitine L-Aspartate is a high-quality ingredient designed for sports nutrition and dietary supplement formulations. Its excellent water solubility, stable powder properties, and versatile processing compatibility make it suitable for tablets, capsules, powders, sachets, and beverage applications. Manufactured under controlled conditions, it delivers consistent quality, reliable batch-to-batch performance, and dependable global supply for commercial-scale production.",
    "features": [
      {
        "title": "Sports Nutrition & Performance Support",
        "text": "Supports energy metabolism and endurance by promoting efficient fatty acid transport and cellular energy production, making it an ideal ingredient for sports nutrition, recovery, and active lifestyle formulations."
      },
      {
        "title": "Fat Metabolism & Cellular Energy",
        "text": "Helps transport long-chain fatty acids into the mitochondria for β-oxidation while supporting normal metabolic processes, contributing to efficient energy utilization and reduced physical fatigue."
      },
      {
        "title": "Muscle Recovery & Reduced Fatigue",
        "text": "L-Aspartic Acid plays a role in amino acid metabolism and energy pathways, supporting post-exercise recovery, muscle function, and reduced exercise-induced fatigue in performance-focused formulations."
      },
      {
        "title": "Dual-Action Mitochondrial Energy Enhancement",
        "text": "Combines the fatty acid transport capabilities of L-Carnitine with the metabolic support of L-Aspartic Acid, enhancing ATP generation through complementary mitochondrial energy pathways."
      },
      {
        "title": "Excellent Water Solubility",
        "text": "Dissolves rapidly in aqueous systems, enabling easy incorporation into powders, effervescent tablets, sachets, nutritional beverages, and liquid supplement formulations without complex processing."
      },
      {
        "title": "Superior Manufacturing Compatibility",
        "text": "Offers excellent flowability, blending uniformity, and stability during processing, ensuring consistent performance across tablets, capsules, stick packs, and powdered nutritional products."
      },
      {
        "title": "Versatile Formulation Flexibility",
        "text": "Suitable for a wide range of applications including dietary supplements, sports nutrition, functional beverages, medical nutrition, and wellness products, with reliable processing characteristics for large-scale manufacturing."
      }
    ],
    "applications": [
      {
        "title": "Sports Nutrition Products",
        "text": "Widely used across sports and performance nutrition product categories."
      },
      {
        "title": "Dietary Supplements",
        "text": "Suitable for supplement formulations developed in tablet, capsule, sachet, and powder formats for daily nutritional applications."
      },
      {
        "title": "Nutraceutical & Beverage",
        "text": "Used across nutraceutical products, nutritional beverages, drink mixes, and ready-to-mix formulations for modern nutrition and wellness categories."
      },
      {
        "title": "Functional Nutrition Products",
        "text": "Suitable for advanced nutrition formulations developed for changing consumer and market requirements."
      },
      {
        "title": "Pharmaceutical Applications",
        "text": "Suitable for selected pharmaceutical product categories based on development requirements."
      },
      {
        "title": "Functional Food & Beverage Products",
        "text": "Suitable for nutritional beverages, drink mixes, fortified foods, and other functional nutrition applications."
      }
    ],
    "image": "/img/scenes/supplements-2.jpg"
  },
  {
    "slug": "glycine",
    "sourceSlug": "glycine",
    "name": "Glycine",
    "category": "Amino Acids and Derivatives",
    "cas": "56-40-6",
    "formula": "C₂H₅NO₂",
    "iupac": "2-Aminoacetic acid",
    "specs": [
      {
        "label": "Appearance",
        "value": "White, odourless crystalline powder"
      },
      {
        "label": "Assay",
        "value": "98.5% to 101.5%; BP specification 98.5% to 101.0%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container at room temperature"
      }
    ],
    "shelfLife": "5 years",
    "summary": "Aditya chemical offer high quality Glycine it is one of the most widely used ingredients across food, pharmaceutical, and personal care industries Glycine is a simple yet versatile amino acid that plays a crucial role in various biological processes.",
    "description": "Aditya chemical offer high quality Glycine it is one of the most widely used ingredients across food, pharmaceutical, and personal care industries Glycine is a simple yet versatile amino acid that plays a crucial role in various biological processes. As the smallest amino acid, it is a key building block for proteins and is essential for the synthesis of important biomolecules, including collagen and neurotransmitters Its mild sweet taste, and compatibility across formulations make it a practical and versatile ingredient for manufacturers across multiple sectors.",
    "features": [
      {
        "title": "Nutritional Supplement",
        "text": "Acts as an essential amino acid source in energy drinks and protein powders to drive muscle growth and tissue repair."
      },
      {
        "title": "Amino Acid Therapy",
        "text": "Serves as a foundational component in clinical intravenous solutions for patients requiring total parenteral nutrition."
      },
      {
        "title": "Skin Conditioning Agent",
        "text": "Improves skin hydration, tone, and elasticity when formulated into advanced topical creams, lotions, and anti-aging serums."
      },
      {
        "title": "Rapid Aqueous Solubilization",
        "text": "Dissolves rapidly and completely in water, producing crystal clear liquid formulations with absolutely no sediment."
      },
      {
        "title": "Dual-Action Inhibitory Neurotransmission",
        "text": "Calms the central nervous system by regulating motor and sensory pathways to naturally support healthy sleep architectures."
      },
      {
        "title": "Non-Hygroscopic Crystalline Stability",
        "text": "Resists environmental moisture absorption to prevent powder caking, ensuring smooth industrial flow and an extended shelf-life."
      },
      {
        "title": "Collagen & Joint Health",
        "text": "Supplies the primary molecular building block required to maintain structural elasticity and strength in skin, tendons, and cartilage."
      },
      {
        "title": "Antioxidant Production",
        "text": "Acts as a mandatory raw material for synthesizing glutathione, the body's master antioxidant that shields cells from oxidative stress."
      }
    ],
    "applications": [],
    "image": "/img/products/glycine.jpg"
  },
  {
    "slug": "l-lysine-hcl",
    "sourceSlug": "l-lysine-hcl",
    "name": "L-Lysine Monohydrochloride",
    "category": "Amino Acids and Derivatives",
    "cas": "657-27-2",
    "formula": "C₆H₁₄N₂O₂·HCl",
    "iupac": "(2S)-2,6-Diaminohexanoic acid hydrochloride",
    "specs": [
      {
        "label": "Appearance",
        "value": "White or almost white crystalline powder, or colourless crystals"
      },
      {
        "label": "Assay",
        "value": "98.5% to 101.5% on a dried basis"
      },
      {
        "label": "Chloride content",
        "value": "19.0% to 19.6%"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container and protect from light"
      }
    ],
    "shelfLife": "5 years",
    "summary": "Aditya Chemical is a manufacturer of L-Lysine hydrochloride is a vital amino acid compound that plays a crucial role in various biological processes.",
    "description": "Aditya Chemical is a manufacturer of L-Lysine hydrochloride is a vital amino acid compound that plays a crucial role in various biological processes. As a key building block of proteins, it is essential for growth, tissue repair, and the production of hormones and enzymes. This compound is particularly beneficial in the pharmaceutical and nutritional industries, where it is commonly used as a dietary supplement to support muscle recovery and enhance overall health. L-Lysine hydrochloride is also recognized for its potential in improving calcium absorption, which is vital for bone health, making it an excellent choice for formulations aimed at promoting skeletal strength.",
    "features": [
      {
        "title": "Excellent Stability",
        "text": "The hydrochloride salt form offers improved stability."
      },
      {
        "title": "Nutritional Supplements",
        "text": "Often used to support muscle recovery, boost immune function, and promote calcium absorption"
      },
      {
        "title": "High-Density Compactability for Compression",
        "text": "Compresses into highly dense tablet cores without fracturing or capping, minimizing the need for large filler excipients."
      },
      {
        "title": "Advanced Wound Healing & Surgical Recovery Matrices",
        "text": "Drives the cross-linking process of collagen to accelerate deep wound healing and tissue repair post-surgery."
      },
      {
        "title": "Protein & Collagen Synthesis",
        "text": "It acts as a foundational building block for tissue growth and repair, playing a critical role in the production of collagen for healthy skin, tendons, and bones."
      },
      {
        "title": "Controlled Bioavailability",
        "text": "Upon ingestion, the compound rapidly dissociates in gastric juices. This ensures immediate absorption through the small intestine for direct distribution to bodily tissues"
      }
    ],
    "applications": [],
    "image": "/img/products/l-lysine-hcl.jpg"
  },
  {
    "slug": "dl-methionine",
    "sourceSlug": "dl-methionine-2",
    "name": "DL-Methionine",
    "category": "Amino Acids and Derivatives",
    "cas": "59-51-8",
    "formula": "C₅H₁₁NO₂S",
    "iupac": "2-Amino-4-(methylsulfanyl)butanoic acid",
    "specs": [
      {
        "label": "Appearance",
        "value": "Almost white crystalline powder or small flakes"
      },
      {
        "label": "Assay",
        "value": "99.0% to 101.0% on dried basis"
      },
      {
        "label": "Storage",
        "value": "Store in a well-closed container and protect from light"
      }
    ],
    "shelfLife": "5 years",
    "summary": "Aditya Chemicals offers a high-quality DL-Methionine, which is a vital amino acid that plays a crucial role in various biological processes.",
    "description": "Aditya Chemicals offers a high-quality DL-Methionine, which is a vital amino acid that plays a crucial role in various biological processes. As a sulfur-containing amino acid, it is essential for protein synthesis and serves as a precursor for other important biomolecules. This compound is widely utilized in the food and feed industries as a dietary supplement to enhance growth and improve overall health in livestock and poultry. Its antioxidant properties also make it beneficial in reducing oxidative stress",
    "features": [
      {
        "title": "Liver Detoxification & Hepatic Health",
        "text": "Supports liver function by aiding detoxification, protecting against fatty liver disease, and assisting in the treatment of liver cirrhosis and hepatitis."
      },
      {
        "title": "Antioxidant & Free Radical Scavenger",
        "text": "Acts as a direct precursor for glutathione, a powerful antioxidant that protects cells from oxidative stress, reduces inflammation, and supports immune function."
      },
      {
        "title": "Anti-Aging",
        "text": "Boosts collagen synthesis and skin repair in anti-aging topicals while acting as a natural detoxifying agent to shield skin from environmental pollutants."
      },
      {
        "title": "UV Protection & Sunscreens",
        "text": "Helps mitigate UV-induced skin damage by neutralizing free radicals generated by sun exposure."
      },
      {
        "title": "Hair & Scalp Care",
        "text": "Strengthens hair structure by directly supporting keratin production, actively preventing hair loss, brittleness, and breakage"
      },
      {
        "title": "Strong Metabolic Lipotropic Activity",
        "text": "Regulates lipid metabolism by facilitating choline and lecithin synthesis, helping to mobilize and break down fats within hepatic tissues."
      },
      {
        "title": "Predictable Crystalline Particle Distribution",
        "text": "Engineered with uniform crystal sizes to resist packing and density shifts, ensuring excellent flowability and absolute weight uniformity in production hoppers."
      }
    ],
    "applications": [],
    "image": "/img/products/dl-methionine.jpg"
  },
  {
    "slug": "l-arginine-l-aspartate",
    "sourceSlug": "arginine-aspartate-2",
    "name": "L-Arginine L-Aspartate",
    "category": "Amino Acids and Derivatives",
    "cas": "7675-83-4",
    "formula": "C₁₀H₂₁N₅O₆",
    "iupac": "(2S)-2-Amino-5-guanidinopentanoic acid (2S)-2-aminobutanedioate",
    "specs": [
      {
        "label": "Appearance",
        "value": "White or almost white granules or powder"
      },
      {
        "label": "Assay",
        "value": "99.0% to 101.0% on dried basis"
      },
      {
        "label": "Storage",
        "value": "Preserve in a well-closed container"
      }
    ],
    "shelfLife": "5 years",
    "summary": "Aditya chemicals offers a high purity L-Arginine L-aspartate it is a salt composed of L-Arginine combined with Aspartic Acid, it is intended for the dietary management of metabolic disorders, including creatine kinase deficiency, this product also has clinical properties that can be used to treat skin conditions such as dryness and ichthyosis.",
    "description": "Aditya chemicals offers a high purity L-Arginine L-aspartate it is a salt composed of L-Arginine combined with Aspartic Acid, it is intended for the dietary management of metabolic disorders, including creatine kinase deficiency, this product also has clinical properties that can be used to treat skin conditions such as dryness and ichthyosis. Aditya chemical’s Arginine aspartate is a globally trusted ingredient, manufactured with strict quality standards to meet the requirements of advanced nutraceutical, dietary ingredients, food and pharmaceutical applications.",
    "features": [
      {
        "title": "Cardiovascular Support",
        "text": "Regulates blood pressure and improves vascular endothelial health by driving nitric oxide production for enhanced vasodilation."
      },
      {
        "title": "Dual-Cycle Metabolic Synergy (Urea & Krebs Cycles)",
        "text": "Drives the urea cycle to clear toxic ammonia while simultaneously feeding the Krebs cycle to regenerate cellular energy."
      },
      {
        "title": "Enhanced Aqueous Dissolution Velocity",
        "text": "Exhibits an advanced water dissolution rate compared to free bases, enabling rapid, sediment-free liquid formulations."
      },
      {
        "title": "Superior Crystalline Stability & Reduced Hygroscopicity",
        "text": "Organizes into a robust, moisture-resistant crystal lattice that eliminates powder caking and structural degradation."
      },
      {
        "title": "High-Density Granular Compressibility",
        "text": "Compacts cleanly into hard, durable tablet cores at lower pressures, preventing common defects like capping, lamination, and edge fracturing"
      }
    ],
    "applications": [],
    "image": "/img/products/l-arginine-l-aspartate.jpg"
  }
];

export const getProduct = (slug: string) => catalog.find((p) => p.slug === slug);
