import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPARATIFS } from "@/data/guides";
import { getProduct } from "@/data/catalog";
import { AffiliateButton } from "@/components/AffiliateButton";
import { ProductCard } from "@/components/ProductCard";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { clip, articleSchema, breadcrumbSchema, formatDateUS } from "@/lib/seo";

export function generateStaticParams() {
  return COMPARATIFS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const g = COMPARATIFS.find((x) => x.slug === params.slug);
  if (!g) return {};
  return { title: clip(g.titre, 50), description: clip(g.description, 155), alternates: { canonical: `/comparisons/${g.slug}/` } };
}

type Bloc = { h2: string; p?: string[]; ul?: string[]; ol?: string[] };

type Contenu = {
  intro: string[];
  verdict: string;
  libelleA?: string;
  libelleB?: string;
  tableau: { critere: string; a: string; b: string }[];
  /** Sections rédigées entre le tableau et le verdict (h2 + paragraphes + listes). */
  sections?: Bloc[];
  /** FAQ affichée en <details> + balisage FAQPage. */
  faq?: { q: string; a: string }[];
  /** Maillage interne : uniquement des pages publiees. */
  liens?: { href: string; label: string }[];
};

const CONTENUS: Record<string, Contenu> = {
  "best-hot-air-brush-2026": {
    intro: [
      "Looking for the best hot-air brush without falling for fake reviews? Here is the short version: the one-step heated brush is the simplest option for fine to normal hair, because it dries and adds volume in a single pass. For thick hair or pure express drying, a powerful dryer still wins.",
      "Our method: we compare the rated power, the heat and speed settings, what each tool physically includes, and the type of hair each one suits. We only publish figures we can confirm on the product page, and everything else is marked as to be checked at the retailer.",
    ],
    verdict: "Verdict: volume in one motion on fine to normal hair → one-step heated brush. Speed and heavy volume on thick hair → 1875 W dryer. Both links below go to the retailer to check the current price, stock and exact specification.",
    libelleA: "One-step heated brush",
    libelleB: "1875 W hair dryer",
    tableau: [
      { critere: "Best for", a: "Fine to normal hair, daily volume", b: "Thick or soaking-wet hair, express drying" },
      { critere: "Rated power", a: "1100 W", b: "1875 W" },
      { critere: "Controls", a: "3 heat, 2 speed", b: "Check at the retailer" },
      { critere: "Head", a: "Integrated oval brush, no attachments", b: "Check included accessories" },
      { critere: "Handle", a: "One tool, one motion", b: "Dryer only, pair it with a round brush" },
    ],
  },
  "one-step-brush-vs-powerful-dryer": {
    intro: [
      "An honest duel: the one-step heated brush bets on simplicity (one tool, one motion, volume as it dries), the 1875 W dryer bets on raw power and portability.",
      "Choose by hair type: fine to normal and rushed in the morning → heated brush. Thick, curly or simply in a hurry after the gym → powerful dryer.",
    ],
    verdict: "If you keep only one: heated brush for simplicity, 1875 W dryer for power and travel. Heat settings, accessories and warranty vary, so confirm them at the retailer before you buy.",
    libelleA: "One-step heated brush",
    libelleB: "1875 W hair dryer",
    tableau: [
      { critere: "Styling time", a: "One pass, volume as you dry", b: "3–6 min drying, then style" },
      { critere: "Learning curve", a: "Low", b: "Low" },
      { critere: "Weak point", a: "Underpowered on very thick hair", b: "No volume or style on its own" },
      { critere: "Travel", a: "Bulky relative to a dryer", b: "Lightweight, built for travel" },
    ],
  },
  "best-foundation-for-dry-skin": {
    intro: [
      "Most dry-skin foundation advice assumes a liquid or serum formula. A foundation stick behaves differently: the compact cream is denser, goes on in thin layers, and its matte finish sits on top of the skin instead of melting into it. On dehydrated skin that reads flat rather than luminous.",
      "That does not make the stick a bad choice — it changes the order of the routine. On dry or normal-to-dry skin the cream base has to go on first, in enough quantity to do its job. The stick then only has to even out the tone, not carry the hydration.",
      "The realistic expectation: a matte stick will never give you a dewy finish. What it does give you is speed, a controlled shine level, and a format that survives a bag.",
    ],
    verdict:
      "Dry-skin routine: apply the ceramide cream generously and let it set, then pass the stick over in two thin layers with a damp sponge. Keep the stick out of flaky areas. If you want glow on top, mist or mix a drop of hydration rather than expecting it from the stick itself.",
    libelleA: "Matte stick",
    libelleB: "Hydrating cream base",
    tableau: [
      { critere: "Format", a: "Cream stick, applied from the tube", b: "Lotion cream, worked into the skin" },
      { critere: "Finish", a: "Natural matte, shine-free", b: "Skin-like, soft glow" },
      { critere: "Role", a: "Evens out tone on top of a base", b: "Does the hydrating work itself" },
      { critere: "Coverage", a: "Natural matte, as described on the listing", b: "Light, used as a base layer" },
      { critere: "Best for", a: "Normal to combination skin, or on the go", b: "Dry to normal skin, morning and night" },
      { critere: "Skip if", a: "Very dry or flaky skin with no rich base first", b: "Oily skin that needs matte control" },
    ],
  },
  "shea-butter-vs-body-oil": {
    intro: [
      "They are not the same product in two formats. One is a solid fat that melts on contact with skin; the other is a liquid blend that spreads in seconds. The right choice depends less on \u201cwhich one is better\u201d than on where you apply it, how dry your skin is, and whether you can tolerate a rich film.",
      "Everything on the shea butter side of this page comes from the retailer listing, checked on 18 October 2026. The oil side stays general on purpose: \u201cbody oil\u201d covers formulas that behave nothing alike, so the only reliable source is the ingredient list of the exact bottle in your hand.",
    ],
    verdict:
      "Take the raw shea butter if your dry patches are localised (elbows, knees, heels, feet), you accept a rich texture and a natural scent, you want one product for body and hair ends, and you want a large format that lasts. Take a body oil if you need to cover large areas fast, you dislike a tacky film, you want a satin finish before getting dressed, or you use it for massage. The combination that works best: cream or lotion on damp skin, then a thin layer of butter on the areas that still pull. Oil alone does not replace water, and butter alone can be enough on a very dry patch.",
    libelleA: "Raw shea butter",
    libelleB: "Body oil",
    tableau: [
      { critere: "Format", a: "Solid in a tub, melts on contact with skin", b: "Liquid in a bottle or a spray" },
      { critere: "Texture", a: "Rich, thick, leaves a film", b: "Fluid, glides, spreads fast" },
      { critere: "Absorption", a: "Slow: it stays on the surface", b: "Varies: \u201cdry oils\u201d sink in fast, richer blends stay greasy" },
      { critere: "After feel", a: "Occlusive, can feel tacky", b: "Depends on the base: light film or visible shine" },
      { critere: "Scent", a: "Strong natural scent (raw, unrefined)", b: "From neutral to heavily fragranced" },
      { critere: "Best zones", a: "Very dry patches: elbows, knees, heels, feet", b: "Large areas: legs, arms, back; massage" },
      { critere: "Very dry skin", a: "The film holds", b: "Depends on the formula" },
      { critere: "If you hate greasy films", a: "Avoid", b: "Only if it is labelled dry oil or dry-touch" },
      { critere: "On hair", a: "Works on ends", b: "Works, but watch the dose" },
      { critere: "What the label actually tells you", a: "Format, raw or refined, solid", b: "Ingredient list, \u201cdry oil\u201d, \u201cfragrance-free\u201d" },
    ],
    sections: [
      {
        h2: "What raw shea butter actually is",
        p: [
          "The product on this page is described by the retailer as raw, unrefined, degummed ivory shea butter in a 16 oz (473 ml) tub, marketed for skin, hair and face. That wording matters: \u201cshea butter\u201d on a label can also mean a blended cream that contains a small percentage of butter.",
          "\u201cDegummed\u201d means the gums naturally present in the raw fat were removed. It is still unrefined, so the color and the smell stay those of the raw ingredient.",
        ],
        ul: [
          "It is not an oil. It is a solid fat that melts at skin temperature, which is why it has to be warmed between the palms before it spreads.",
          "It stays on the surface. That is the whole point on a cracked heel, and exactly why it feels heavy on a large area of skin that is only slightly dry.",
          "It has a smell. Unrefined butter smells like roasted nuts. \u201cNo added fragrance\u201d does not mean \u201cno scent\u201d.",
        ],
      },
      {
        h2: "What a body oil actually is",
        p: [
          "A body oil is a blend: plant oils, mineral oil, or both, sometimes with silicones. Two families cover almost everything on the shelf.",
        ],
        ul: [
          "Dry oils (labelled dry oil or dry-touch): thin film, fast absorption, satin finish. Usually the only oils you can put on in the morning and get dressed right after.",
          "Rich oils: more film, slower absorption, better for massage or for very dry skin at night.",
        ],
      },
      {
        h2: "The rule that matters more than the product",
        p: [
          "Neither product adds water to the skin. An oil or a butter slows down the water that is already there from evaporating. Applied to bone-dry skin, both simply seal in dryness.",
          "The sequence that works: damp skin after the shower, then a lotion or a cream while it is still damp, then a thin layer of butter on the areas that still feel tight. Oil first and lotion after is the order that leaves skin greasy on top and tight underneath.",
        ],
      },
      {
        h2: "The 3 cases where raw shea butter is the wrong pick",
        ol: [
          "You want to cover the whole body straight out of the shower, in under a minute. A solid butter needs warming and time; a lotion or a dry oil does the job faster.",
          "You hate the feeling of a film on the skin, or you get dressed immediately after. The butter stays perceptible for a long while.",
          "You have acne-prone skin on the back, chest or shoulders. A rich occlusive is not the first thing to try on those areas.",
        ],
      },
      {
        h2: "How this page was built",
        p: [
          "No test, no lab result, no invented trial. The shea butter facts come from the retailer listing checked on 18 October 2026. The oil characteristics are general and conditional: read the ingredient list of the exact bottle you are considering before you buy.",
        ],
      },
    ],
    faq: [
      {
        q: "Can shea butter replace a body oil?",
        a: "On a very dry patch, yes. On the whole body, no: it is too rich and too slow to spread.",
      },
      {
        q: "Can I put body oil on top of shea butter?",
        a: "It adds film, not hydration. If you want more moisture, add a water-based lotion first rather than another oil.",
      },
      {
        q: "Why does raw shea butter smell so strong?",
        a: "That is the smell of unrefined butter. Refined shea is closer to neutral, but it has gone through more processing.",
      },
      {
        q: "Is shea butter safe on acne-prone skin?",
        a: "It is a thick, occlusive fat and opinions on comedogenicity differ by source. On acne-prone areas, patch-test on a small zone and use it sparingly rather than assuming it is safe.",
      },
      {
        q: "Which one should I use for eczema?",
        a: "No promises here. Patch-test on a small area and ask a healthcare professional: a product page is not a diagnosis.",
      },
    ],
    liens: [
      { href: "/guides/body-oil-before-or-after-lotion", label: "Body oil before or after lotion? The correct order" },
      { href: "/comparisons/body-oil-vs-body-lotion", label: "Body oil vs body lotion: what each one actually does" },
    ],
  },
  "body-oil-vs-body-lotion": {
    intro: [
      "Most pages answer this question with \u201cit depends\u201d and stop there. The mechanism is simpler than that: a lotion brings water and holds some of it, an oil holds water in. One adds something, the other slows what is already there from leaving.",
      "That single difference decides most of the choice. Skin that feels tight after a shower is not fixed by oil alone. Skin that is rough on the surface is not fixed by a light lotion alone. Below: the comparison, the timing that matters more than the product, and the combination that works on very dry skin.",
    ],
    verdict:
      "Lotion or cream alone if your skin is normal to dry with no rough patches, you want to get dressed right after, or you want one product and one step. Oil alone if your skin is already hydrated and you want a satin finish, for massage, or to cover large areas fast. On very dry skin, the combination beats both: cream on damp skin within three minutes, then a thin layer of butter or oil only where the skin still pulls. The first step is a water-based product \u2014 a ceramide cream in a large format covers it \u2014 and the second is an occlusive, where a raw shea butter or a body oil does the job.",
    libelleA: "Body lotion / cream",
    libelleB: "Body oil",
    tableau: [
      { critere: "Main role", a: "Brings water and emollients", b: "Slows water loss (occlusive)" },
      { critere: "Texture", a: "Cream, spreads, sinks in", b: "Fluid, glides, leaves a film" },
      { critere: "On damp skin", a: "Ideal: it holds the water from the shower", b: "Possible, but the hydrating effect stays limited" },
      { critere: "On very dry, rough skin", a: "Yes, with a richer formula", b: "Not enough on its own" },
      { critere: "Finish", a: "Matte to satin", b: "Satin to shiny" },
      { critere: "Application time", a: "30 to 60 seconds", b: "10 to 20 seconds on large areas" },
      { critere: "After feel", a: "Supple skin", b: "A film, sometimes tacky" },
      { critere: "Clothes right after", a: "Fine after 2 to 3 minutes", b: "Can stain if you use too much" },
      { critere: "Fragrance-free options", a: "Wide choice", b: "Rarer: check the label" },
      { critere: "Skip it if", a: "Oily skin that needs a lighter texture", b: "Acne-prone chest and back" },
    ],
    sections: [
      {
        h2: "Why timing matters more than the product",
        p: [
          "A lotion needs water to work with. Applied about three minutes after the shower, on skin that is still damp, it traps the water that is already there. Applied to completely dry skin, it does part of its job and can feel like it disappears within the hour.",
          "An oil on dry skin only greases the surface. The classic mistake \u2014 oil first, lotion on top \u2014 leaves the lotion sitting on the film instead of sinking in. That is the order question, and it has its own page.",
        ],
      },
      {
        h2: "Lotion alone: when it is enough",
        ul: [
          "Normal to dry skin with no rough patches.",
          "You want to get dressed immediately after.",
          "You want one product, one step, no layering.",
          "You need a fragrance-free formula: the choice is wider on the lotion side.",
        ],
      },
      {
        h2: "Oil alone: when it makes sense",
        ul: [
          "Your skin is already hydrated and you want a satin finish.",
          "For massage.",
          "Large areas, applied fast.",
          "You are avoiding the greasy step rather than the water step.",
        ],
      },
      {
        h2: "The combination that works on very dry skin",
        ol: [
          "After the shower, pat the skin dry and leave it damp.",
          "Apply the cream or lotion everywhere within about three minutes.",
          "Add a thin layer of butter or oil only where the skin still pulls: elbows, knees, heels.",
        ],
        p: [
          "A ceramide cream in a 19 oz tub, fragrance-free and non-comedogenic, marketed for face and body, covers the first step. A raw shea butter in a 16 oz tub covers the second on the areas that pull. Both are optional: if your skin is only slightly dry, step one is enough.",
        ],
      },
      {
        h2: "The limits, said plainly",
        ul: [
          "An oil does not hydrate, it seals. On dehydrated skin it can feel comfortable without fixing the tightness.",
          "A light lotion can be insufficient in winter on very dry skin: the answer is a richer formula, not more layers.",
          "Too much oil means stained clothes and a tacky feel. A small amount is enough for both legs.",
          "Neither product treats a skin condition such as eczema or psoriasis: that is a medical question.",
        ],
      },
      {
        h2: "How this page was built",
        p: [
          "No test, no lab result, no invented trial. The product details quoted here come from the retailer listings checked in October 2026: 19 oz, ceramides and hyaluronic acid, fragrance-free, non-comedogenic for the cream; raw, unrefined, 16 oz for the shea butter. The rest is standard body-care practice. Patch-test a new product on a small area before using it on the whole body.",
        ],
      },
    ],
    faq: [
      {
        q: "Is body oil better than body lotion for dry skin?",
        a: "Neither is better: they do different jobs. Lotion brings water, oil slows water loss. On very dry skin, the two together work better than either one alone.",
      },
      {
        q: "Can I use body oil instead of lotion?",
        a: "If your skin is already hydrated and you only want a finish or a massage, yes. If your skin feels tight after a shower, no: oil alone seals in the dryness.",
      },
      {
        q: "Which one goes first, lotion or oil?",
        a: "Lotion first, on damp skin, then oil on the areas that still pull. The reverse order leaves the lotion on the film of oil.",
      },
      {
        q: "Can I mix the oil and the lotion in my hand?",
        a: "You can, but you lose the point of the order. Two thin successive layers work better than one mixed layer.",
      },
      {
        q: "How much should I use?",
        a: "Three to four pumps of lotion for the whole body, and about a small amount of butter or two to three pumps of oil for both legs.",
      },
      {
        q: "Is body oil comedogenic?",
        a: "It depends on the oil and on your skin. On an acne-prone chest and back, skip the oil and keep a non-comedogenic lotion instead.",
      },
    ],
    liens: [
      { href: "/guides/body-oil-before-or-after-lotion", label: "Body oil before or after lotion? The correct order" },
      { href: "/guides/dry-body-oil-vs-body-lotion", label: "Dry body oil vs body lotion: texture and finish" },
      { href: "/comparisons/shea-butter-vs-body-oil", label: "Shea butter vs body oil: which one for dry skin" },
      { href: "/product/ceramide-moisturizing-cream", label: "CeraVe Moisturizing Cream, 19 oz tub" },
      { href: "/product/raw-shea-butter-16oz", label: "Raw shea butter, 16 oz tub" },
    ],
  },
  "oil-body-wash-vs-body-wash": {
    intro: [
      "This is the most searched question of the whole body-care cluster, and the answer fits in one sentence: a classic body wash cleans by removing sebum, an oil body wash cleans while sparing more of it. It is not a premium version of the same product. It is a different trade-off.",
      "That trade-off has a cost, and it is rarely mentioned: less lather, a film some people dislike, a slippery shower floor, and a real weakness on oily backs and on thick mineral sunscreen. Below: the comparison, who should switch, who should not, and how to tell a real oil wash from a gel wash with a little oil in it.",
    ],
    verdict:
      "Switch if your skin feels tight after a classic wash, if you shower hot and often, or if your skin has simply become drier with age. Stay with a classic wash on the back, the chest, the underarms and the feet, and after a hard workout. For most people the answer is not one or the other: an oil wash on the body, a classic wash where sebum is concentrated. The product linked on this page follows that logic, with glycerin listed first, a multi-oil blend and mild surfactants, and it is not truly fragrance-free: its scent comes from botanical extracts, so check the ingredient list if that matters to you.",
    libelleA: "Classic body wash",
    libelleB: "Oil body wash",
    tableau: [
      { critere: "Base", a: "Surfactants in water", b: "Oils and emulsifiers, often glycerin first" },
      { critere: "Cleansing", a: "Strong: removes sebum, sweat, sunscreen", b: "Gentle: lifts sunscreen and pollution, spares more of the lipid film" },
      { critere: "Feel during", a: "Lather", b: "Little or no lather" },
      { critere: "Feel after", a: "Can feel tight if the formula is harsh", b: "Supple skin, light film" },
      { critere: "Dry to very dry skin", a: "Often too stripping", b: "The main use case" },
      { critere: "Oily skin, back, underarms", a: "Suitable", b: "Not enough on its own" },
      { critere: "Rinsing", a: "Easy", b: "Needs more water, floor gets slippery" },
      { critere: "Scent", a: "Varies", b: "Often fragranced" },
      { critere: "In the shower", a: "Standard use", b: "Before wetting, or on wet skin, depending on the instructions" },
      { critere: "What you can check on the listing", a: "The type of surfactants", b: "The word oil, the base (mineral or plant), the fragrance" },
    ],
    sections: [
      {
        h2: "Who should switch",
        ul: [
          "Skin that feels tight after the shower, especially in winter.",
          "Frequent hot showers, which strip the lipid film faster than the skin rebuilds it.",
          "Older or very dry skin, where a classic wash has become uncomfortable.",
          "Anyone who dislikes lather and the squeaky-clean feeling that comes with it.",
        ],
      },
      {
        h2: "Who should not",
        ul: [
          "An oily back or chest, or skin that breaks out there: the oil can clog.",
          "Removing a thick mineral sunscreen: a classic wash is still more effective.",
          "A hard, sweaty workout: salt and sweat call for a more thorough cleanse.",
          "A shower floor that gets slippery easily: it is a genuine fall risk, not a detail.",
        ],
      },
      {
        h2: "The compromise that works",
        p: [
          "Most people do not have to choose. Oil wash on the body, classic wash on the underarms, the feet and the back: that is the most common arrangement in practice, and it keeps the benefit where the skin is dry without losing the cleansing power where sebum is concentrated.",
        ],
      },
      {
        h2: "How to choose on the label",
        ol: [
          "Look at the base: mineral oil (occlusive, neutral) or plant oils (more nourishing, sometimes more expensive).",
          "Look for fragrance-free if your skin is reactive: shower oils are often fragranced.",
          "Read the instructions: some go on dry skin before rinsing, others under the shower. It is not a detail, it changes the result.",
          "Be suspicious of deep clean on an oil: it contradicts the principle of the product.",
        ],
      },
      {
        h2: "The product that matches this page",
        p: [
          "One concrete example, checked on its listing: Naturium The Glow Getter Multi-Oil Body Wash, 16.9 fl oz (500 ml).",
          "What the listing actually says: glycerin listed first, before water; a blend of sea buckthorn, rose hip, jojoba and squalane; an oil-to-lather texture; marketed for all skin types as a gentle cleanser that does not strip moisture; neither SLS nor SLES in the published ingredient list.",
          "On fragrance, the wording matters: no added fragrance appears in the ingredient list, but the scent comes from botanical extracts such as vanilla, gardenia and clove. It is not an unscented product, and it should not be described as one.",
          "This is exactly the compromise described above: it is not pure oil, and it does contain mild surfactants. It is an oil body wash in the commercial sense, not an oil that you apply and rinse off.",
        ],
      },
      {
        h2: "What the search results hide",
        p: [
          "Many people type body oil wash and get classic gel washes that contain a little oil. On the first page of results, real oil washes and oil-enriched gels sit side by side, and the bottle rarely makes the difference obvious.",
          "The 3-second test: open the ingredient list. If water is the first ingredient and the oil arrives fifth, it is a gel wash with oil in it. If glycerin or an oil is at the top, you are looking at the right type of product.",
        ],
      },
      {
        h2: "The limits, said plainly",
        ul: [
          "An oil body wash does not disinfect, and it does not replace a proper cleanse after very sweaty activity.",
          "It can leave a film. If you hate that feeling, a rich classic wash is the better choice.",
          "No body wash treats a skin condition. Dermatitis and eczema are medical questions.",
        ],
      },
      {
        h2: "How this page was built",
        p: [
          "No test, no lab result, no invented trial. The product details quoted here come from the retailer listing checked in October 2026: 16.9 fl oz, glycerin first, the four oils named on the label, no SLS or SLES in the published list, no added fragrance but botanical extracts for the scent. No price is shown on this page: check it at the retailer. Patch-test a new product on a small area before using it on the whole body.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I use an oil body wash every day?",
        a: "Yes on dry skin. On combination skin, alternate with a mild classic wash, especially on the back and underarms.",
      },
      {
        q: "Does an oil body wash lather?",
        a: "Little or not at all. Less lather does not mean less cleansing: it means the surfactants are milder.",
      },
      {
        q: "Oil body wash or body oil after the shower?",
        a: "Different jobs. One cleans, the other seals water in. The oil comes after the lotion, not instead of the wash.",
      },
      {
        q: "Is an oil body wash greasy?",
        a: "It rinses clean, but it can leave a light film on the skin. If you dislike that, a rich classic wash is a better fit.",
      },
      {
        q: "Is the Naturium wash fragrance-free?",
        a: "The ingredient list shows no added fragrance, but the scent comes from botanical extracts such as vanilla, gardenia and clove. It is not unscented.",
      },
    ],
    liens: [
      { href: "/guides/body-oil-before-or-after-lotion", label: "Body oil before or after lotion? The correct order" },
      { href: "/comparisons/body-oil-vs-body-lotion", label: "Body oil vs body lotion: what each one actually does" },
      { href: "/product/naturium-glow-getter-multi-oil-body-wash", label: "Naturium The Glow Getter Multi-Oil Body Wash" },
      { href: "/guides", label: "All beauty guides" },
    ],
  },
  "concealer-vs-corrector-dry-skin": {
    intro: [
      "They are sold side by side and they do not do the same job. A corrector neutralizes a colour: it is the peach, apricot or green tone that cancels a blue circle or a red patch. A concealer matches the skin and covers what is left. Using one where the other belongs is the usual reason a base looks grey, chalky or simply does not hide anything.",
      "On dry skin the order and the texture matter as much as the shade. Cream formulas, thin layers, and a tap rather than a drag. Below: what each product does, the order that holds until the evening, and the cases no product can fix.",
    ],
    verdict:
      "Corrector first, in a thin layer, only on the colour you want to cancel. Concealer second, only where coverage is still missing. On dry skin, start with a cream base, apply with a damp sponge or a fingertip, and keep powder off the areas that flake. If the shadow under the eye comes from a hollow rather than from colour, no corrector or concealer removes it: that is a light and structure question, not a pigment question.",
    libelleA: "Corrector",
    libelleB: "Concealer",
    tableau: [
      { critere: "Main role", a: "Neutralizes a colour", b: "Covers and evens the skin tone" },
      { critere: "Shade logic", a: "Opposite of the colour to cancel (peach for blue, green for redness)", b: "Close to your skin tone" },
      { critere: "Coverage", a: "Sheer to medium, concentrated on one zone", b: "Light to full, depending on the formula" },
      { critere: "Where it goes", a: "Only on the area that needs neutralising", b: "Under the eyes, on spots, anywhere coverage is needed" },
      { critere: "Order", a: "First", b: "Second, and only if needed" },
      { critere: "Texture on dry skin", a: "Cream, thin, tapped in", b: "Cream or fluid; avoid matte, powdery finishes" },
      { critere: "Quantity", a: "A pinhead per area", b: "A small dot per zone, built in layers" },
      { critere: "If you skip it", a: "The concealer has to cover a colour it was not made for", b: "The colour stays visible under a transparent layer" },
      { critere: "Usual mistake", a: "Applying it over the whole face", b: "Applying too much, then powdering dry skin" },
    ],
    sections: [
      {
        h2: "What a corrector actually does",
        p: [
          "Colour correction is basic colour theory applied to skin. Blue and purple under-eye circles are cancelled by a warm peach or apricot tone. Redness, around the nose or on a healing spot, is cancelled by a green tone. The corrector does not hide the area: it removes the colour that makes the area visible.",
          "That is why a corrector looks wrong when it is applied like a concealer. In a thick layer over the whole under-eye area, a peach tone reads orange on fair skin. It is meant to be a small amount, on the colour only.",
        ],
      },
      {
        h2: "What a concealer actually does",
        p: [
          "A concealer is a skin-tone product with more pigment than a foundation. Its job is to even out what is still visible after correction: a small spot, a visible vessel, a shadow at the inner corner. The shade should sit close to the skin, one half-tone lighter at most under the eye.",
          "A concealer can hide a slight colour difference on its own. It cannot cancel a strong blue or purple circle without turning grey, because grey is what a skin-tone pigment does over blue.",
        ],
      },
      {
        h2: "The order that holds on dry skin",
        ol: [
          "Cleanse, then apply your cream while the skin is still slightly damp.",
          "Let it set for a minute: a concealer applied on a wet cream slides.",
          "Tap a pinhead of corrector only on the colour, with a fingertip or a damp sponge.",
          "Add concealer only where coverage is still missing, in small dots, and tap again.",
          "Leave the flaky areas unpowdered. Powder is what makes dry skin look drier by mid-afternoon.",
        ],
      },
      {
        h2: "Why it creases by noon",
        ul: [
          "Too much product: a thick layer moves with the skin and folds.",
          "Dragging instead of tapping: the product sits in the fine lines instead of on the surface.",
          "A matte, powdery formula on skin that lacks water: it grabs the flakes.",
          "Powder on top of cream on a dry under-eye: it dries the area further.",
        ],
        p: [
          "The fix is rarely a new product. It is less product, a damp sponge, and a cream base underneath.",
        ],
      },
      {
        h2: "The shade question",
        p: [
          "For the concealer, start from your skin tone. The Age Rewind concealer linked on this page is sold here in shade 110, which is a fair tone: check the shade chart on the listing before buying, because a screenshot or a swatch photo is not a reliable match.",
          "For the corrector, the shade depends on the colour of the circle, not on the skin tone. Peach for blue and purple, green for redness, and a lighter peach for very fair skin. If you cannot tell the colour of your circles, look at them in daylight, not in a bathroom mirror.",
        ],
      },
      {
        h2: "What no product fixes",
        ul: [
          "A shadow caused by a hollow under the eye: it is structure, not pigment. Only light and, if it matters to you, a professional opinion change it.",
          "Dark circles linked to lack of sleep, allergies or anaemia: a cosmetic product covers, it does not treat.",
          "A reaction, a sting or a flare-up: stop the product and ask a healthcare professional.",
        ],
      },
      {
        h2: "How this page was built",
        p: [
          "No test, no lab result, no invented trial. The product facts quoted here come from the retailer listing checked in October 2026: a sponge-tip applicator, a multi-use claim (conceal, contour, correct), a crease-resistant claim, up to 12 hours of wear as claimed by the brand, and shade 110 sold on that page. Those are claims, not measured results. No price is shown here: check it at the retailer.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need both a corrector and a concealer?",
        a: "No. If your circles are light, a concealer alone is enough. A corrector becomes useful when the colour is strong enough that a skin-tone concealer turns grey over it.",
      },
      {
        q: "Which one goes first?",
        a: "Corrector first, on the colour only, then concealer where coverage is still missing. The reverse order means covering a colour with a product that cannot cancel it.",
      },
      {
        q: "Can I use a peach corrector on dark circles?",
        a: "Peach and apricot are the usual choice for blue and purple circles. On deeper skin tones, a more saturated orange or red-toned corrector is often a better match. Test on the area itself, in daylight.",
      },
      {
        q: "Why does my concealer crease on dry skin?",
        a: "Usually too much product, a matte formula, or powder on top. Use less, tap with a damp sponge, and keep powder off the under-eye if the skin flakes.",
      },
      {
        q: "Does the sponge tip apply it correctly?",
        a: "It is practical and it deposits a small amount, which is what you want. Wipe the tip after use, and tap the product in with a finger or a separate sponge for a smoother finish.",
      },
      {
        q: "Can a concealer hide a shadow under the eye?",
        a: "It can soften a colour difference. It cannot remove a shadow caused by a hollow: that is a structure question, and no pigment fixes it.",
      },
    ],
    liens: [
      { href: "/guides/beginner-makeup-routine-5-steps", label: "Beginner makeup routine: 5 steps, 10 minutes" },
      { href: "/comparisons/best-foundation-for-dry-skin", label: "Foundation stick vs cream base on dry skin" },
      { href: "/product/age-rewind-eraser-concealer", label: "Maybelline Instant Age Rewind Eraser Concealer" },
      { href: "/product/ceramide-moisturizing-cream", label: "CeraVe Moisturizing Cream, 19 oz tub" },
      { href: "/product/real-techniques-miracle-complexion-sponge", label: "Real Techniques Miracle Complexion Sponge" },
    ],
  },
};

export default function ComparisonDetail({ params }: { params: { slug: string } }) {
  const g = COMPARATIFS.find((x) => x.slug === params.slug);
  if (!g) notFound();
  const c = CONTENUS[g.slug] ?? { intro: [g.description], verdict: "Compare the full breakdowns below, then check price and stock at the retailer.", tableau: [] };
  const produits = g.produitsLies.map(getProduct).filter(Boolean);
  const faqLd = c.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;
  return (
    <>
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({
        headline: g.titre, description: g.description, image: g.image,
        dateModified: g.majLe, url: `/comparisons/${g.slug}/`,
      })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: 'Home', href: '/' },
        { name: 'Comparisons', href: '/comparisons' },
        { name: g.titre },
      ])) }} />
      <p style={{ margin: "22px 0 0", fontSize: "0.88rem" }}><Link href="/">Home</Link> / <Link href="/comparisons">Comparisons</Link> / {g.titre}</p>
      <h1 style={{ fontFamily: "var(--font-display)", margin: "8px 0" }}>{g.titre}</h1>
      <p style={{ color: "var(--muted)" }}>{g.description} · {g.lectureMin} min read · Updated {formatDateUS(g.majLe)}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={g.image} alt={g.imageAlt} style={{ borderRadius: 18, width: "100%", maxHeight: 380, objectFit: "cover" }} />
      <div className="prose" style={{ marginTop: 16 }}>
        {c.intro.map((p, i) => <p key={i}>{p}</p>)}
        {c.tableau.length > 0 && (
          <>
            <h2>Comparison table</h2>
            <table className="compare-table">
              <thead><tr><th>Criterion</th><th>{c.libelleA ?? "Option A"}</th><th>{c.libelleB ?? "Option B"}</th></tr></thead>
              <tbody>{c.tableau.map((r) => <tr key={r.critere}><td><strong>{r.critere}</strong></td><td>{r.a}</td><td>{r.b}</td></tr>)}</tbody>
            </table>
          </>
        )}
        {produits.length > 0 && (
          <div className="affiliate-box" style={{ marginTop: 18 }}>
            <div style={{ flex: "1 1 240px" }}>
              <strong>Products linked in this comparison</strong><br />
              <span style={{ color: "#d9c4b4", fontSize: "0.9rem" }}>
                Why each one is here — then size, stock and price at Amazon when you click.
              </span>
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {produits.map((p) => p && (
                <div key={p.slug} style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 210, flex: "1 1 210px", maxWidth: 320 }}>
                  <span style={{ color: "#d9c4b4", fontSize: "0.85rem", lineHeight: 1.35 }}>
                    <strong>{p.nom}</strong><br />{p.pourquoi}
                  </span>
                  <AffiliateButton
                    url={p.urlAffiliation}
                    productSlug={p.slug}
                    category={p.categorie}
                    merchant={p.marchand}
                    label="See Price on Amazon"
                    small
                  />
                </div>
              ))}
            </div>
          </div>
        )}
        {c.sections?.map((s) => (
          <section key={s.h2}>
            <h2>{s.h2}</h2>
            {s.p?.map((p, i) => <p key={i}>{p}</p>)}
            {s.ul && <ul>{s.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
            {s.ol && <ol>{s.ol.map((li) => <li key={li}>{li}</li>)}</ol>}
          </section>
        ))}
        <h2>Our argued recommendation</h2>
        <p>{c.verdict}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "12px 0" }}>
          {produits.map((p) => p && (
            <AffiliateButton key={p.slug} url={p.urlAffiliation} productSlug={p.slug} category={p.categorie} merchant={p.marchand} label={`View: ${p.nom.slice(0, 28)}…`} />
          ))}
        </div>
        {c.faq && c.faq.length > 0 && (
          <>
            <h2>Frequently asked questions</h2>
            <div className="faq">
              {c.faq.map((f) => (
                <details key={f.q}><summary><strong>{f.q}</strong></summary><p>{f.a}</p></details>
              ))}
            </div>
          </>
        )}
        {c.liens && c.liens.length > 0 && (
          <>
            <h2>Keep reading</h2>
            <ul>
              {c.liens.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </>
        )}
        <h2>The full breakdown</h2>
      </div>
      <div className="grid-3">
        {produits.map((p) => p && <ProductCard key={p.slug} p={p} />)}
      </div>
      {produits[0] && (
        <StickyBuyBar
          url={produits[0].urlAffiliation}
          productSlug={produits[0].slug}
          category={produits[0].categorie}
          merchant={produits[0].marchand}
          productName={produits[0].nom}
        />
      )}
    </>
  );
}
