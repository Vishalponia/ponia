
import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPlay,
  FiCheck,
} from "react-icons/fi";
import HeroSlider from "./HeroSlider";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white text-navy">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-32 h-[450px] w-[450px] rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-sky-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-8 py-6 sm:gap-10 sm:py-12 lg:min-h-[calc(100vh-80px)] lg:grid-cols-2 lg:gap-14 lg:py-16">

          {/* LEFT CONTENT */}
          <div className="relative z-10 mx-auto w-full max-w-2xl lg:mx-0">

            {/* PREMIUM BADGE */}
            <div className="mb-5 inline-flex items-center gap-2.5 sm:mb-7 rounded-full border border-blue-100 bg-blue-50/80 px-4 py-2.5 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
              </span>

              <span className="text-xs font-extrabold uppercase tracking-[0.20em] text-red-600 sm:text-sm">
                Free Home Delivery on all Ponia'g Hing Products
              </span>
            </div>

            {/* MAIN HEADING */}
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-6xl lg:text-6xl xl:text-7xl">
              Small Pinch.
              <br />

              <span className="relative inline-block text-blue-700">
                Big Flavour.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 320 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8C75 2 190 2 317 7"
                    stroke="#93C5FD"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            
             {/* <h2 className="mt-5 text-lg sm:mt-7 sm:text-xl font-bold leading-relaxed text-slate-800 lg:text-2xl">
              हर खाने में स्वाद और खुशबू का एहसास।
            </h2>

            
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Bring your everyday cooking to life with Ponia'g Hing.
              Discover the distinctive aroma and authentic flavour that
              makes every meal feel special.
            </p>

            <p className="mt-2 text-sm leading-7 text-slate-500 sm:text-base">
              Ponia'g Hing के साथ अपने हर व्यंजन को बनाएं और भी खास।
            </p>  */}

            {/* CTA BUTTONS */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">

              <Link
                to="/our-hing"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl sm:text-base"
              >
                Shop Our Hing

                <FiArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about-us"
                className="group inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:text-base"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                  <FiPlay size={15} fill="currentColor" />
                </span>

                Our Story
              </Link>

            </div>

            {/* TRUST POINTS */}
             <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-100 pt-7 sm:grid-cols-3 sm:gap-3">

              {[
                "Authentic Flavour",
                "Quality Focused",
                "100% Pure Hing",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-blue-800"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <FiCheck size={14} strokeWidth={3} />
                  </span>

                  {item}
                </div>
              ))}

            </div> 
          </div>

          {/* PHOTO SLIDER */}
          <div className="relative order-first mx-auto w-full max-w-md sm:max-w-lg lg:order-none lg:max-w-[480px]">
            <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-blue-100/70 blur-2xl sm:-inset-6" />
            <HeroSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

















