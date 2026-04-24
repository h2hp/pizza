"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

type Slide = {
  id: number;
  image: string;
};

const slides: Slide[] = [
  { id: 1, image: "/banners/banner1.png" },
  { id: 2, image: "/banners/banner2.png" },
  { id: 3, image: "/banners/banner3.png" },
  { id: 4, image: "/banners/banner1.png" },
];

export function BannerSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const orderedSlides = useMemo(
    () =>
      slides.map((_, offset) => slides[(currentIndex + offset) % slides.length]),
    [currentIndex],
  );

  return (
    <section className="mb-8">
      <div className="relative">
        <div className="hidden items-center justify-center gap-5 xl:flex">
          {orderedSlides.map((slide, index) => {
            const isMain = index === 1 || index === 2;

            return (
              <div
                key={`${slide.id}-${index}`}
                className={`relative shrink-0 overflow-hidden rounded-[16px] shadow-[0_16px_35px_rgba(15,23,42,0.16)] transition-all duration-500 ${
                  isMain
                    ? "h-[270px] w-[470px]"
                    : "h-[240px] w-[290px] opacity-45 grayscale"
                }`}
              >
                <img
                  src={slide.image}
                  alt={`banner-${slide.id}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {index === 0 ? (
                  <button
                    onClick={prevSlide}
                    className="absolute bottom-1/2 right-5 flex h-10 w-10 translate-y-1/2 items-center justify-center rounded-full bg-amber-400 text-zinc-900 shadow transition hover:bg-amber-300"
                    aria-label="Предыдущий слайд"
                  >
                    <ChevronLeft size={20} />
                  </button>
                ) : null}

                {index === 3 ? (
                  <button
                    onClick={nextSlide}
                    className="absolute bottom-1/2 left-5 flex h-10 w-10 translate-y-1/2 items-center justify-center rounded-full bg-amber-400 text-zinc-900 shadow transition hover:bg-amber-300"
                    aria-label="Следующий слайд"
                  >
                    <ChevronRight size={20} />
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="relative overflow-hidden rounded-[28px] xl:hidden">
          <div className="relative h-[300px] w-full md:h-[360px]">
            <img
              src={orderedSlides[1]?.image ?? slides[0].image}
              alt={`banner-${orderedSlides[1]?.id ?? slides[0].id}`}
              className="h-full w-full rounded-[28px] object-cover"
            />
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-800 shadow transition hover:bg-white"
            aria-label="Предыдущий слайд"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-800 shadow transition hover:bg-white"
            aria-label="Следующий слайд"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentIndex
                ? "w-8 bg-[#e1b039]"
                : "w-3 bg-zinc-300 hover:bg-zinc-400"
            }`}
            aria-label={`Перейти к слайду ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
