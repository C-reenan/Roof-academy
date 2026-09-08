"use client";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Hook } from "@/components/Hook";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { Credentials } from "@/components/Credentials";
import { Projects } from "@/components/Projects";
import { Gallery } from "@/components/Gallery";
import { QuoteForm } from "@/components/QuoteForm";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
      <main className="relative"> 

  <div
    style={{
      position: "absolute",
      top: "0",
      left: "50%",
      transform: "translateX(-50%)",
      width: "700px",
      height: "700px",
      background: "#5CC0F2",
      opacity: "0.22",
      filter: "blur(150px)",
      zIndex: "0"
      
    }}
  />

  
      <Nav />
      <Hero />
      <Hook />
      <Stats />
      <Services />
      <Credentials />
      <Projects />
      <Gallery />


<section
  id="quote"
  className="relative isolate overflow-hidden py-16 md:py-24"
  style={{ background: "linear-gradient(180deg, rgba(13,35,56,1) 0%, rgba(20,51,82,1) 100%)" }}
>
  {/* subtle glow blob */}
  <div
    aria-hidden
    style={{
      position: "absolute", top: "0", left: "50%", transform: "translateX(-50%)",
      width: "700px", height: "500px",
      background: "radial-gradient(ellipse, rgba(92,192,242,0.12) 0%, transparent 70%)",
      pointerEvents: "none", zIndex: 0,
    }}
  />

  <div className="relative mx-auto max-w-3xl px-6 lg:px-10" style={{ zIndex: 1 }}>

    <p className="eyebrow">Free quote</p>
    <h2 className="display mt-6 text-balance text-4xl leading-[1.04] sm:text-5xl md:text-[56px]">
      Tell us about<br />
      <span className="text-accent/80">your roof.</span>
    </h2>

    <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-steel">
      Fill in the form below and we&apos;ll come back to you within one working day — no hard sell, no commitment.
      We&apos;ll assess your job, give you a clear breakdown of costs, and let you decide.
      All quotes are completely free and carry no obligation whatsoever.
    </p>

    <div className="mt-8 flex flex-wrap gap-3">
      {["No obligation", "Response within 24 hrs", "Free survey included", "Fully insured"].map((t) => (
        <span
          key={t}
          className="inline-flex items-center gap-1.5 rounded-full border border-blue-light/[0.18] bg-white/[0.04] px-4 py-1.5 text-[12px] font-medium tracking-wide text-steel"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#5CC0F2" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t}
        </span>
      ))}
    </div>

    <div className="mt-12 border-t border-blue-light/[0.10]" />

    <div className="mt-10">
      <QuoteForm />
    </div>
  </div>
</section>
      <Footer />
    </main>
    
  );
}