import React, { useState } from "react";

interface NewsletterSectionProps {
  onSubscribe: (email: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({
  onSubscribe,
}) => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    onSubscribe(email);
    setIsSubmitted(true);
    setEmail("");
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section
      id="newsletter-banner-section"
      className="relative w-full pt-16 pb-20 md:pt-20 md:pb-28 my-12 md:my-20 flex flex-col items-center justify-center select-none overflow-hidden"
    >
      {/* Background Banner with Giant Centered Typography */}
      <div className="w-full bg-[#EFE8E2] border-y border-black/10 py-16 sm:py-24 md:py-28 flex items-center justify-center overflow-hidden relative mask-marquee">
        <div className="marquee-track flex whitespace-nowrap items-center">
          <span className="font-display-xl font-black text-[15vw] md:text-[13vw] leading-none uppercase tracking-tighter text-black px-6">
            SUBSCRIBE OUR NEWSLETTER • HOODIE SUPPLY CO. •
          </span>
          <span className="font-display-xl font-black text-[15vw] md:text-[13vw] leading-none uppercase tracking-tighter text-black px-6">
            SUBSCRIBE OUR NEWSLETTER • HOODIE SUPPLY CO. •
          </span>
        </div>
      </div>

      {/* Model Image with subtle floating animation & mix-blend-multiply */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-[460px] sm:h-[540px] md:h-[620px] w-full max-w-[480px] pointer-events-none flex items-center justify-center animate-floatSlow">
        <img
          id="newsletter-model-image"
          alt="Newsletter Editorial Model"
          className="h-full w-auto object-contain mix-blend-multiply pointer-events-none drop-shadow-md"
          src="https://lh3.googleusercontent.com/aida/AEtjO1UrTIiJq_6dfpneMkjcjupPLEyh-1gyzwCer6O9juH6-G-suFbm4yWHN5bhgaG9V7ZOMWrbEzyGHiL8ZiX18g9xBzONrkRFXcsVI2PzatvpqbBrtcUZQEUhXVmmPxgftoLglUHnDi6LPplz7Z2A6lWgG3iatqjrvZqsuX0k8CCFwPq9o0y7SP1v-rMKYW-yd1ipTiGxlyiAXCoGOnniiiejgpXto6-C2CWgWisQ_OlVC0peH6jjFipVoA"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Floating Email Input Pill Container */}
      <div className="relative z-20 -mt-7 sm:-mt-8 w-full max-w-[340px] sm:max-w-md md:max-w-lg px-4 pointer-events-auto">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center shadow-2xl rounded-full bg-white transition-all duration-300 hover:shadow-[0_16px_36px_rgba(0,0,0,0.2)]"
        >
          <input
            id="newsletter-email-input"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={
              isSubmitted ? "THANKS FOR JOINING!" : "YOUR EMAIL ADDRESS"
            }
            className="w-full bg-white rounded-full pl-6 sm:pl-8 pr-24 sm:pr-28 py-3.5 sm:py-4 border border-black font-label-caps text-[11px] sm:text-[12px] focus:outline-none focus:ring-2 focus:ring-black placeholder:text-neutral-500 text-black tracking-wider uppercase transition-all duration-300"
          />
          <button
            id="newsletter-join-submit-btn"
            type="submit"
            className="absolute right-1.5 sm:right-2 bg-black text-white rounded-full px-6 sm:px-8 py-2 sm:py-2.5 font-label-caps text-[10px] sm:text-[11px] font-bold tracking-widest uppercase hover:bg-neutral-800 transition-all duration-300 cursor-pointer active:scale-95 shadow-md hover:scale-105"
          >
            {isSubmitted ? "DONE" : "JOIN"}
          </button>
        </form>
      </div>
    </section>
  );
};
