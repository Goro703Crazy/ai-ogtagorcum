import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slide1Title from "@/components/slides/Slide1Title";
import Slide2WhatIsAI from "@/components/slides/Slide2WhatIsAI";
import Slide3Tools from "@/components/slides/Slide3Tools";
import Slide4BestPractices from "@/components/slides/Slide4BestPractices";
import Slide5Mistakes from "@/components/slides/Slide5Mistakes";
import Slide6Future from "@/components/slides/Slide6Future";

const slides = [
  Slide1Title,
  Slide2WhatIsAI,
  Slide3Tools,
  Slide4BestPractices,
  Slide5Mistakes,
  Slide6Future,
];

const Index = () => {
  const [current, setCurrent] = useState(0);
  const [key, setKey] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < slides.length) {
        setCurrent(index);
        setKey((k) => k + 1);
      }
    },
    []
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goTo(current + 1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(current - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current, goTo]);

  const SlideComponent = slides[current];

  return (
    <div className="h-screen w-screen bg-background flex flex-col overflow-hidden">
      {/* Slide area */}
      <div className="flex-1 relative" key={key}>
        <div className="absolute inset-0 slide-enter">
          <SlideComponent />
        </div>
      </div>

      {/* Navigation bar */}
      <div className="h-16 border-t border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
        {/* Prev */}
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors font-display text-[14px]"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        {/* Dots */}
        <div className="flex items-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`nav-dot w-3 h-3 rounded-full transition-all ${
                i === current
                  ? "active bg-primary"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
            />
          ))}
          <span className="ml-4 text-muted-foreground font-display text-[14px]">
            {current + 1} / {slides.length}
          </span>
        </div>

        {/* Next */}
        <button
          onClick={() => goTo(current + 1)}
          disabled={current === slides.length - 1}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors font-display text-[14px]"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Index;
