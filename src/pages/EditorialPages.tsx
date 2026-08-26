import React from "react";
import { ArrowRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { PageIntro } from "../components/PageIntro";
import { ProductCard } from "../components/ProductCard";
import { CATALOG_PRODUCTS, JOURNAL_POSTS, LOOKBOOKS } from "../data/site";

export function LookbooksPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Visual field notes / 03 studies"
        title="Garments in their habitat"
        copy="The lookbook is not decoration. Each issue shows how volume, texture, and graphic scale behave once the garment leaves the product grid."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        {LOOKBOOKS.map((item, index) => (
          <motion.article
            key={item.slug}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid border-t border-black py-8 md:grid-cols-[110px_1fr_1.25fr] md:gap-8"
          >
            <p className="font-label-caps text-[9px] uppercase text-black/45">
              0{index + 1} / {item.issue}
            </p>
            <div>
              <h2 className="font-display-xl text-4xl font-black uppercase md:text-6xl">
                {item.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-black/55">
                {item.copy}
              </p>
              <Link
                to={`/lookbook/${item.slug}`}
                className="mt-6 inline-flex items-center gap-2 font-label-caps text-[9px] font-bold uppercase underline"
              >
                Open the study <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Link
              to={`/lookbook/${item.slug}`}
              className="mt-7 aspect-[16/10] overflow-hidden border border-black md:mt-0"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </Link>
          </motion.article>
        ))}
      </section>
    </main>
  );
}

export function LookbookDetailPage() {
  const { slug } = useParams();
  const item = LOOKBOOKS.find((look) => look.slug === slug);
  if (!item) return <Navigate to="/404" replace />;
  const products = item.productIds
    .map((id) => CATALOG_PRODUCTS.find((product) => product.id === id))
    .filter(Boolean);
  return (
    <main>
      <section className="relative h-[78vh] min-h-[560px] overflow-hidden bg-black text-white">
        <img
          src={item.image}
          alt={item.title}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-[1440px] px-5 pb-12 md:px-10">
          <p className="font-label-caps text-[10px] uppercase tracking-[.28em] text-white/60">
            {item.issue} · {item.season}
          </p>
          <h1 className="mt-3 font-display-xl text-[clamp(4rem,12vw,10rem)] font-black uppercase leading-[.8]">
            {item.title}
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-2">
          <p className="font-display-xl text-4xl font-black uppercase leading-tight">
            A garment is only resolved when proportion survives movement.
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-black/55">
            {item.copy} This study documents the tension between structure and
            ease—what the piece does from the front, side, and distance, without
            styling it beyond recognition.
          </p>
        </div>
        <div className="mt-16 grid gap-3 md:grid-cols-3">
          {[item.image, products[1]?.image, products[2]?.image].map(
            (src, index) => (
              <div
                key={index}
                className={`${index === 1 ? "md:mt-20" : ""} aspect-[3/4] overflow-hidden border border-black`}
              >
                <img
                  src={src}
                  alt={`${item.title} frame ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ),
          )}
        </div>
      </section>
      <section className="border-t border-black bg-[#eeeae4] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display-xl text-5xl font-black uppercase">
            Shop the study
          </h2>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product!.id} product={product!} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function JournalPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Notes on fabric, fit, and repetition"
        title="The field journal"
        copy="Practical writing for people who want to understand what they wear, care for it well, and buy with fewer unknowns."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          {JOURNAL_POSTS.map((post, index) => (
            <article
              key={post.slug}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <Link to={`/journal/${post.slug}`} className="group">
                <div
                  className={`overflow-hidden border border-black ${index === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}
                >
                  <img
                    src={post.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
                <p className="mt-5 font-label-caps text-[9px] uppercase text-black/45">
                  {post.category} · {post.date}
                </p>
                <h2 className="mt-2 font-display-xl text-3xl font-black uppercase leading-tight group-hover:underline md:text-4xl">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-black/55">
                  {post.excerpt}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function JournalDetailPage() {
  const { slug } = useParams();
  const post = JOURNAL_POSTS.find((item) => item.slug === slug);
  if (!post) return <Navigate to="/404" replace />;
  return (
    <main>
      <PageIntro
        eyebrow={`${post.category} / ${post.date} / 5 min read`}
        title={post.title}
        copy={post.excerpt}
      />
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-10">
        <img
          src={post.image}
          alt=""
          className="aspect-[16/10] w-full border border-black object-cover"
        />
        <div className="prose-copy">
          <p className="lead">
            Heavy clothing is read first through silhouette, but it is
            understood through use. Weight determines whether a hood stands, a
            shoulder drops cleanly, and a hem recovers after a full day.
          </p>
          <h2>Start with the role</h2>
          <p>
            Before reading a specification, decide what the garment must do. A
            warm outer layer, a daily indoor uniform, and a graphic statement
            need different balances of density, softness, and structure.
          </p>
          <h2>Read weight with construction</h2>
          <p>
            GSM alone is not a quality score. Fibre, knit, finishing, seam
            choice, and pattern all change the result. We publish these details
            together so the number has context.
          </p>
          <blockquote>
            Good information shortens the distance between expectation and daily
            wear.
          </blockquote>
          <h2>Let the piece age honestly</h2>
          <p>
            Cold washing, air drying, and reducing unnecessary wash cycles
            protect colour and recovery. The aim is not to freeze the garment in
            time, but to let wear become part of its record.
          </p>
        </div>
        <div className="mt-14 border-t border-black pt-7">
          <Link
            to="/journal"
            className="font-label-caps text-[9px] font-bold uppercase underline"
          >
            Return to all field notes
          </Link>
        </div>
      </article>
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Hoodie Supply Co. / Independent concept"
        title="Weight before noise"
        copy="We design repeatable street uniforms around fabric weight, controlled proportion, and information that helps the wearer make a clear decision."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
        <div className="grid gap-px border border-black bg-black md:grid-cols-3">
          {[
            [
              "01",
              "Material clarity",
              "Weight, composition, finish, and care are part of the design—not fine print.",
            ],
            [
              "02",
              "Measured volume",
              "Oversized does not mean unplanned. Every shoulder, length, and opening has a role.",
            ],
            [
              "03",
              "Useful longevity",
              "The best garment earns repetition through comfort, construction, and an honest ageing process.",
            ],
          ].map(([n, title, copy]) => (
            <article key={n} className="bg-[#faf9f9] p-7 md:min-h-80">
              <p className="font-label-caps text-[9px] font-bold">{n}</p>
              <h2 className="mt-16 font-display-xl text-3xl font-black uppercase">
                {title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-black/55">
                {copy}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-20 grid gap-8 md:grid-cols-2 md:items-center">
          <img
            src={LOOKBOOKS[1].image}
            alt="Hoodie editorial construction study"
            className="aspect-[4/5] w-full border border-black object-cover"
          />
          <div className="md:p-10">
            <p className="font-label-caps text-[9px] uppercase tracking-[.24em] text-black/45">
              Working principle
            </p>
            <h2 className="mt-4 font-display-xl text-5xl font-black uppercase">
              Build fewer, explain more
            </h2>
            <p className="mt-6 text-base leading-relaxed text-black/60">
              Hoodie is presented as a frontend product concept: a visual
              identity, full commerce journey, editorial layer, member service,
              and operations interface. The backend touchpoints are represented
              honestly as demo states so the experience can be evaluated before
              infrastructure is committed.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex bg-black px-6 py-4 font-label-caps text-[9px] font-bold uppercase text-white"
            >
              Inspect the collection
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
