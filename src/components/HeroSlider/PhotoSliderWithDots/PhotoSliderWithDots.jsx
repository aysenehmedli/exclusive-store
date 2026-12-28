import { useEffect, useRef, useState } from "react";
import heroImg from "../../../assets/images/HeroSlider/image.png";

const slides = [
  { id: 1, src: heroImg, alt: "iPhone 14 Series - Up to 10% off Voucher" },
  { id: 2, src: heroImg, alt: "iPhone 14 Series - Up to 10% off Voucher" },
  { id: 3, src: heroImg, alt: "iPhone 14 Series - Up to 10% off Voucher" },
  { id: 4, src: heroImg, alt: "iPhone 14 Series - Up to 10% off Voucher" },
  { id: 5, src: heroImg, alt: "iPhone 14 Series - Up to 10% off Voucher" },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const activeRef = useRef(0);
  const lockRef = useRef(false);

  const goTo = (index, instant = false) => {
    const track = trackRef.current;
    if (!track) return;

    const next = ((index % slides.length) + slides.length) % slides.length;
    activeRef.current = next;
    setActive(next);

    lockRef.current = true;
    track.scrollTo({
      left: next * track.clientWidth,
      behavior: instant ? "auto" : "smooth",
    });

    window.clearTimeout(goTo._t);
    goTo._t = window.setTimeout(() => {
      lockRef.current = false;
    }, instant ? 50 : 450);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = (activeRef.current + 1) % slides.length;
      goTo(next, next === 0);
    }, 3000);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(goTo._t);
    };
  }, []);

  const onScroll = () => {
    if (lockRef.current) return;
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;

    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== activeRef.current) {
      activeRef.current = index;
      setActive(index);
    }
  };

  return (
    <div className="w-full pt-10">
      <div className="relative overflow-hidden bg-black">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="h-[400px] w-full shrink-0 snap-start"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                className="size-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-3 w-3 cursor-pointer rounded-full transition-colors ${
                index === active
                  ? "bg-[#DB4444] ring-2 ring-white"
                  : "bg-neutral-500 hover:bg-neutral-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}