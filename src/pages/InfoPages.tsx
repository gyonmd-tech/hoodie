import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown, Mail, MapPin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";

const pages: Record<
  string,
  { eyebrow: string; title: string; copy: string; sections: [string, string][] }
> = {
  "/shipping": {
    eyebrow: "Service note / dispatch",
    title: "Delivery without ambiguity",
    copy: "Clear timings, visible costs, and a useful tracking handoff before the order leaves the studio.",
    sections: [
      [
        "Dispatch window",
        "In-stock pieces are prepared within one to two working days. Pre-order or made-to-order timing is stated on the product page before purchase.",
      ],
      [
        "Rates and regions",
        "Standard delivery is calculated in the bag and becomes complimentary above the displayed threshold. Duties for international orders would be shown before payment.",
      ],
      [
        "Tracking",
        "A real implementation would provide an email confirmation and account timeline as soon as the carrier scans the parcel.",
      ],
    ],
  },
  "/returns": {
    eyebrow: "Service note / fit",
    title: "A return should stay simple",
    copy: "Fourteen days to assess fit, with eligibility and next steps visible before you commit.",
    sections: [
      [
        "Eligibility",
        "Unworn pieces with original labels can be registered within fourteen days of delivery. Final-sale or personalised work would be marked before purchase.",
      ],
      [
        "Start the request",
        "Members can open the self-service return flow from an order. Guest orders would use an order number and email verification.",
      ],
      [
        "Refund timing",
        "A production backend would record inspection, approval, and refund status in the order timeline.",
      ],
    ],
  },
  "/privacy": {
    eyebrow: "Policy / demo edition",
    title: "Privacy in plain language",
    copy: "This prototype stores selected demo state only in your browser. It does not transmit checkout, account, or payment data.",
    sections: [
      [
        "Local demo data",
        "Bag, wishlist, comparison, tour progress, and simulated sessions use localStorage so the experience survives a refresh.",
      ],
      [
        "Production expectation",
        "A production build should document processors, retention periods, lawful bases, export requests, and deletion workflows for each region served.",
      ],
      [
        "Your control",
        "Clear site data in browser settings to remove all prototype state from this device.",
      ],
    ],
  },
  "/terms": {
    eyebrow: "Policy / concept terms",
    title: "Terms for this prototype",
    copy: "Hoodie is presented as an interactive frontend concept. Prices, inventory, fulfilment, and identities are fictional demonstration data.",
    sections: [
      [
        "No commercial transaction",
        "The checkout does not process payment or create a binding order. Confirmation states exist to demonstrate the intended experience.",
      ],
      [
        "Content and imagery",
        "Visual assets are used for interface demonstration and should be licensed, replaced, or commissioned before a public commercial release.",
      ],
      [
        "Production readiness",
        "Legal, tax, accessibility, security, and operational review remain required before connecting a real commerce backend.",
      ],
    ],
  },
  "/accessibility": {
    eyebrow: "Product standard / inclusive use",
    title: "Designed to remain operable",
    copy: "A visual-first interface must still preserve keyboard access, focus visibility, readable contrast, clear labels, and reduced-motion preferences.",
    sections: [
      [
        "Navigation",
        "A skip link, meaningful landmarks, persistent URLs, and predictable focus movement help keyboard and assistive technology users.",
      ],
      [
        "Motion",
        "Decorative motion is reduced when the operating system requests it. Information never depends on animation alone.",
      ],
      [
        "Continuous review",
        "Production launch should include automated and manual audits across keyboard, screen reader, zoom, contrast, and real-device conditions.",
      ],
    ],
  },
  "/sustainability": {
    eyebrow: "Material record / direction",
    title: "Durability is the first metric",
    copy: "The concept treats longer useful life, care literacy, and material transparency as design requirements—not a campaign layer.",
    sections: [
      [
        "Publish what matters",
        "Composition, fabric weight, construction, care, and fit belong beside the purchase action so claims can be evaluated.",
      ],
      [
        "Reduce uncertainty",
        "Measurement guidance and fit exchanges reduce avoidable shipping and help a garment enter the right rotation.",
      ],
      [
        "Next proof points",
        "A production brand should add supplier locations, certification scope, repair policy, packaging specification, and annual progress reporting.",
      ],
    ],
  },
};

export function InfoPage() {
  const location = useLocation();
  const page = pages[location.pathname] || pages["/shipping"];
  return (
    <main>
      <PageIntro eyebrow={page.eyebrow} title={page.title} copy={page.copy} />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-10">
        <div className="divide-y divide-black border-y border-black">
          {page.sections.map(([title, copy], index) => (
            <article
              key={title}
              className="grid gap-4 py-8 md:grid-cols-[80px_240px_1fr]"
            >
              <p className="font-label-caps text-[9px] text-black/40">
                0{index + 1}
              </p>
              <h2 className="font-display-xl text-2xl font-black uppercase">
                {title}
              </h2>
              <p className="text-sm leading-relaxed text-black/55">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

const faq = [
  [
    "How should I choose a size?",
    "Use the garment measurements, not only the letter size. Compare chest and length against a hoodie whose silhouette you already trust.",
  ],
  [
    "What does GSM tell me?",
    "GSM describes fabric mass per square metre. It helps anticipate weight and warmth, but knit, fibre, finish, and pattern still shape the result.",
  ],
  [
    "Can I change a demo order?",
    "The current experience is frontend-only. A production build would expose changes until fulfilment locks the order.",
  ],
  [
    "Will saved pieces remain?",
    "Yes, on this device. Wishlist, bag, comparison, and recent views are stored locally for the prototype.",
  ],
];
export function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <main>
      <PageIntro
        eyebrow="Information desk / 04 essentials"
        title="Useful answers first"
        copy="The questions most likely to block a decision, answered before someone has to contact support."
      />
      <section className="mx-auto max-w-4xl px-5 py-16 md:px-10">
        {faq.map(([question, answer], index) => (
          <article
            key={question}
            className="border-t border-black last:border-b"
          >
            <button
              onClick={() => setOpen(open === index ? -1 : index)}
              aria-expanded={open === index}
              className="flex w-full items-center justify-between gap-5 py-6 text-left"
            >
              <span className="font-display-xl text-2xl font-black uppercase">
                {question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform ${open === index ? "rotate-180" : ""}`}
              />
            </button>
            {open === index && (
              <p className="max-w-2xl pb-7 text-sm leading-relaxed text-black/55">
                {answer}
              </p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}

export function SizeGuidePage() {
  return (
    <main>
      <PageIntro
        eyebrow="Fit reference / centimetres"
        title="Measure what already works"
        copy="Lay a trusted garment flat, compare the same points, and choose the silhouette—not just the label."
      />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="aspect-square border border-black bg-[#eeeae4] p-8">
            <div className="relative h-full border-x border-black">
              <span className="absolute left-1/2 top-0 -translate-x-1/2 font-display-xl text-8xl font-black text-black/10">
                FIT
              </span>
              <div className="absolute left-0 right-0 top-1/3 border-t border-dashed border-black">
                <span className="bg-[#eeeae4] pr-2 font-label-caps text-[8px] uppercase">
                  A / Chest
                </span>
              </div>
              <div className="absolute left-0 right-0 bottom-8 border-t border-dashed border-black">
                <span className="bg-[#eeeae4] pr-2 font-label-caps text-[8px] uppercase">
                  B / Length
                </span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-display-xl text-4xl font-black uppercase">
              Reference hoodie
            </h2>
            <table className="mt-7 w-full border-collapse text-left">
              <thead>
                <tr className="bg-black text-white">
                  {["Size", "Chest", "Length", "Sleeve"].map((v) => (
                    <th
                      key={v}
                      className="p-3 font-label-caps text-[8px] uppercase"
                    >
                      {v}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["S", "118", "68", "60"],
                  ["M", "124", "70", "61"],
                  ["L", "130", "73", "63"],
                  ["XL", "136", "76", "65"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-black">
                    {row.map((v) => (
                      <td key={v} className="p-3 text-sm">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-sm leading-relaxed text-black/50">
              Measurements vary by product. Always treat the table on the
              product page as the final reference.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 font-label-caps text-[9px] font-bold uppercase underline"
            >
              Ask for fit guidance <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ContactPage() {
  const [done, setDone] = useState(false);
  return (
    <main>
      <PageIntro
        eyebrow="Studio channel / response within 02 days"
        title="Bring us the useful detail"
        copy="Sizing, wholesale, press, collaboration, or an order question—choose the context so the right person can answer once."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-10 lg:grid-cols-[.7fr_1.3fr]">
        <aside className="space-y-7">
          <div>
            <Mail className="h-5 w-5" />
            <p className="mt-3 font-label-caps text-[9px] font-bold uppercase">
              General studio
            </p>
            <p className="mt-1 text-sm text-black/50">studio@hoodie.example</p>
          </div>
          <div>
            <MapPin className="h-5 w-5" />
            <p className="mt-3 font-label-caps text-[9px] font-bold uppercase">
              Prototype address
            </p>
            <p className="mt-1 text-sm text-black/50">
              18 Concrete Lane · Jakarta
            </p>
          </div>
          <p className="border-t border-black pt-6 text-sm leading-relaxed text-black/50">
            All contact details and submissions are demonstration content. The
            form resolves locally and does not send a message.
          </p>
        </aside>
        {done ? (
          <div className="grid min-h-96 place-items-center border border-black bg-black p-10 text-center text-white">
            <div>
              <Check className="mx-auto h-8 w-8" />
              <h2 className="mt-5 font-display-xl text-4xl font-black uppercase">
                Context received
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/55">
                A production service would create a support record and send a
                confirmation. This demo has completed the interaction locally.
              </p>
              <button
                onClick={() => setDone(false)}
                className="mt-7 border border-white px-5 py-3 font-label-caps text-[9px] font-bold uppercase"
              >
                Send another
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="grid gap-5 border border-black p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Name" />
              <Input label="Email" type="email" />
            </div>
            <label>
              <span className="font-label-caps text-[9px] font-bold uppercase">
                Context
              </span>
              <select className="mt-2 w-full border border-black bg-transparent p-4 text-sm">
                <option>Fit and product guidance</option>
                <option>Order support</option>
                <option>Wholesale</option>
                <option>Press / collaboration</option>
              </select>
            </label>
            <label>
              <span className="font-label-caps text-[9px] font-bold uppercase">
                Message
              </span>
              <textarea
                required
                className="mt-2 min-h-40 w-full border border-black bg-transparent p-4 text-sm"
                placeholder="Include the product, size, or order reference if relevant."
              />
            </label>
            <button className="bg-black p-4 font-label-caps text-[9px] font-bold uppercase text-white">
              Send demo inquiry
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-black px-5 py-20 text-center text-white">
      <div>
        <p className="font-label-caps text-[10px] uppercase tracking-[.3em] text-white/45">
          404 / outside the archive
        </p>
        <h1 className="mt-5 font-display-xl text-[clamp(5rem,18vw,13rem)] font-black uppercase leading-[.75]">
          Wrong turn
        </h1>
        <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-white/55">
          This route is not part of the current Hoodie system. Return to the
          catalogue or begin from the field index.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/"
            className="bg-white px-6 py-4 font-label-caps text-[9px] font-bold uppercase text-black"
          >
            Home index
          </Link>
          <Link
            to="/shop"
            className="border border-white px-6 py-4 font-label-caps text-[9px] font-bold uppercase"
          >
            Catalogue
          </Link>
        </div>
      </div>
    </main>
  );
}
function Input({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label>
      <span className="font-label-caps text-[9px] font-bold uppercase">
        {label}
      </span>
      <input
        required
        type={type}
        className="mt-2 w-full border border-black bg-transparent p-4 text-sm"
      />
    </label>
  );
}
