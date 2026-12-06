import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { heroSlides } from "../data/heroSlides";

const INTERVAL_MS = 3000;
const SWIPE_THRESHOLD = 40;

const slides = heroSlides;

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const count = slides.length;

  const goTo = useCallback((i) => setIndex((i + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) next();
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, next, index]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (delta > SWIPE_THRESHOLD) prev();
      else if (delta < -SWIPE_THRESHOLD) next();
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <div
      className="group/slider relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Ponia'g Hing photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-square sm:rounded-3xl bg-slate-100 shadow-2xl shadow-blue-950/15 ring-1 ring-slate-200 lg:aspect-[4/5] lg:rounded-[2rem]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className="relative h-full w-full shrink-0 overflow-hidden"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={i === 0 ? "eager" : "lazy"}
                draggable="false"
                className="h-full w-full select-none object-cover"
              />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5 pb-6 sm:p-6">
          <p key={`hindi-${index}`} className="animate-toast-in text-sm font-semibold text-gold-light">
            {slides[index].hindi}
          </p>
          <p key={`title-${index}`} className="mt-0.5 animate-toast-in text-2xl font-extrabold text-white">
            {slides[index].title}
          </p>
          {slides[index].link && (
            <Link
              to={slides[index].link}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-navy shadow-md transition hover:bg-gold-light"
            >
              Shop Now
              <FiArrowRight />
            </Link>
          )}
        </div>

        <img
          src="/images/poniag-logo-192.png"
          alt=""
          className="absolute left-3 top-3 h-12 w-12 rounded-full shadow-lg ring-2 ring-white/80 sm:left-5 sm:top-5 sm:h-16 sm:w-16"
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white sm:flex sm:opacity-0 sm:group-hover/slider:opacity-100 sm:focus-visible:opacity-100"
        >
          <FiChevronLeft size={22} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white sm:flex sm:opacity-0 sm:group-hover/slider:opacity-100 sm:focus-visible:opacity-100"
        >
          <FiChevronRight size={22} />
        </button>

        <div className="absolute bottom-6 right-5 flex gap-1.5 sm:right-6">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
