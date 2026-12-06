
import React from "react";

const WelcomeScreen = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#2724d6] text-white">

      {/* BACKGROUND GLOW */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-amber-500/20 blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-500/15 blur-[100px]" />

      {/* DECORATIVE CIRCLES */}
      <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-amber-400/10 sm:h-[480px] sm:w-[480px]" />
      <div className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-amber-400/10 sm:h-[400px] sm:w-[400px]" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-xl px-5 text-center">

        {/* BRAND TOP LINE */}
        <div className="mb-7 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-amber-400/60" />
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">
            Welcome To
          </span>
          <span className="h-px w-10 bg-amber-400/60" />
        </div>

        {/* NAMASTE HANDS */}
        <div className="mx-auto mb-7 flex h-28 w-28 animate-pulse items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10 shadow-[0_0_50px_rgba(245,158,11,0.18)] sm:h-32 sm:w-32">
          <span className="text-6xl sm:text-7xl">
            🙏
          </span>
        </div>

        {/* HINDI WELCOME MESSAGE */}
        <p className="mb-4 text-lg font-semibold tracking-wide text-amber-200 sm:text-xl">
          आपका हार्दिक स्वागत है
        </p>

        {/* BRAND NAME */}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Ponia'g
          <span className="mt-2 block text-amber-400">
            Hathrasi Hing
          </span>
        </h1>

        {/* GOLDEN DIVIDER */}
        <div className="mx-auto my-7 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-amber-400/60" />
          <span className="text-amber-400">✦</span>
          <span className="h-px w-12 bg-amber-400/60" />
        </div>

        {/* HINDI TAGLINE */}
        <h2 className="text-base font-medium leading-relaxed text-white sm:text-xl">
          आपके अपने स्वाद और परंपरा का संगम
        </h2>

        <p className="mt-3 text-sm text-slate-300 sm:text-base">
          हर खाने में स्वाद और खुशबू का एहसास।
        </p>

        {/* LOADING DOTS */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-amber-400" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-amber-400 [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-amber-400 [animation-delay:300ms]" />
        </div>

      </div>

      {/* BOTTOM BRAND MESSAGE */}
      <div className="absolute bottom-8 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-amber-300/70">
          A Taste of Tradition
        </p>
      </div>

    </div>
  );
};

export default WelcomeScreen;
