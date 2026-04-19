import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero animate-hero-reveal py-20 sm:py-24 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(360px,430px)] lg:gap-20">
          <div className="animate-fade-up max-w-3xl text-left">
            <span className="eyebrow mb-5 sm:mb-6">{profile.availability}</span>
            <h1 className="mb-4 text-balance tracking-[-0.04em] sm:mb-5">{profile.name}</h1>
            <h2 className="mb-5 text-balance font-semibold leading-tight sm:mb-6">{profile.tagline}</h2>
            <p className="mb-8 max-w-2xl text-[1.04rem] leading-8 text-slate-300 sm:mb-10 sm:text-[1.08rem]">
              {profile.heroSummary}
            </p>

            <div className="tag-list mt-6 gap-3">
              {profile.heroHighlights.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7cf5d7_0%,#59c3c3_46%,#7aa2f7_100%)] px-8 py-4 text-base font-bold text-[#07111d] shadow-[0_18px_40px_rgba(89,195,195,0.28)] transition-all duration-300 ease-out transform-gpu hover:-translate-y-1 hover:scale-[1.03] hover:brightness-110 hover:shadow-[0_24px_54px_rgba(89,195,195,0.4)]"
                href="#projects"
              >
                View Projects
              </a>
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/15 bg-white/8 px-7 py-4 text-base font-semibold text-white transition-all duration-300 ease-out transform-gpu hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#59c3c3]/50 hover:bg-white/14"
                href="#contact"
              >
                Contact Me
              </a>
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/15 bg-white/8 px-7 py-4 text-base font-semibold text-white transition-all duration-300 ease-out transform-gpu hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#f7b267]/50 hover:bg-white/14"
                href="/resume.pdf"
                download
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="animate-fade-in-delay flex justify-center py-4 lg:justify-end lg:py-8">
            <div className="hero-photo-wrap group relative flex h-[340px] w-[260px] items-center justify-center rounded-2xl bg-[linear-gradient(145deg,rgba(89,195,195,0.96),rgba(122,162,247,0.74),rgba(247,178,103,0.86))] p-[4px] shadow-[0_28px_80px_rgba(0,0,0,0.36)] transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01] sm:h-[360px] sm:w-[280px]">
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.34),transparent_48%)] opacity-90" />
              <div className="absolute -inset-3 -z-10 rounded-[28px] bg-[radial-gradient(circle,rgba(89,195,195,0.2),transparent_62%)] blur-2xl" />
              <div className="absolute -inset-6 -z-20 rounded-[36px] bg-[radial-gradient(circle,rgba(122,162,247,0.12),transparent_66%)] blur-3xl" />
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#0c1728] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] sm:p-5">
                <div className="absolute inset-0 rounded-[20px] shadow-[0_0_42px_rgba(89,195,195,0.24)] transition duration-500 group-hover:shadow-[0_0_60px_rgba(89,195,195,0.35)]" />
                <Image
                  src="/profile-photo.png"
                  alt={`${profile.name} profile photo`}
                  width={260}
                  height={340}
                  className="animate-profile-zoom relative h-[300px] w-[220px] object-contain object-center sm:h-[320px] sm:w-[240px]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center sm:mt-14 lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="scroll-indicator animate-fade-in-delay inline-flex flex-col items-center gap-2 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Scroll
            </span>
            <span className="flex h-12 w-7 items-start justify-center rounded-full border border-white/15 bg-white/6 p-1">
              <span className="scroll-dot h-2.5 w-2.5 rounded-full bg-[linear-gradient(180deg,#7cf5d7,#59c3c3)] shadow-[0_0_12px_rgba(89,195,195,0.55)]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
