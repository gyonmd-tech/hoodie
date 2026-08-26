import React from "react";
import { motion, useReducedMotion } from "motion/react";

export function PageIntro({
  eyebrow,
  title,
  copy,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  dark?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <header
      className={`border-b border-black px-5 pb-12 pt-20 md:px-10 md:pb-16 md:pt-28 ${dark ? "bg-black text-white" : "bg-[#faf9f9]"}`}
    >
      <div className="mx-auto max-w-[1440px]">
        <p
          className={`font-label-caps text-[10px] font-bold uppercase tracking-[.3em] ${dark ? "text-white/45" : "text-black/45"}`}
        >
          {eyebrow}
        </p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="mt-5 max-w-6xl font-display-xl text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-[.82] tracking-[-.055em]"
        >
          {title}
        </motion.h1>
        <p
          className={`mt-8 max-w-xl text-base leading-relaxed md:ml-auto md:text-lg ${dark ? "text-white/55" : "text-black/55"}`}
        >
          {copy}
        </p>
      </div>
    </header>
  );
}
