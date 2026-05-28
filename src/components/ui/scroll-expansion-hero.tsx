import { SplineScene } from "./spline";
import { useEffect, useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image" | "spline";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

export default function ScrollExpandMedia({
  mediaType = "video",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        e.preventDefault();
        return;
      }

      if (!mediaFullyExpanded) {
        e.preventDefault();

        const newProgress = Math.min(
          Math.max(scrollProgress + e.deltaY * 0.0009, 0),
          1
        );

        setScrollProgress(newProgress);

        if (newProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
        }

        if (newProgress < 0.75) {
          setShowContent(false);
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      setTouchStartY(e.touches[0].clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartY) return;

      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY;

      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        e.preventDefault();
        return;
      }

      if (!mediaFullyExpanded) {
        e.preventDefault();

        const scrollFactor = deltaY < 0 ? 0.008 : 0.005;

        const newProgress = Math.min(
          Math.max(scrollProgress + deltaY * scrollFactor, 0),
          1
        );

        setScrollProgress(newProgress);

        if (newProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
        }

        if (newProgress < 0.75) {
          setShowContent(false);
        }

        setTouchStartY(touchY);
      }
    };

    const handleTouchEnd = () => setTouchStartY(0);

    const handleScroll = () => {
      if (!mediaFullyExpanded) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [scrollProgress, mediaFullyExpanded, touchStartY]);

  const mediaWidth = 320 + scrollProgress * (isMobile ? 650 : 1250);
  const mediaHeight = 420 + scrollProgress * (isMobile ? 220 : 430);
  const textTranslateX = scrollProgress * (isMobile ? 160 : 145);

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";

  return (
    <div ref={sectionRef} className="overflow-x-hidden bg-[#050505]">
      <section className="relative flex min-h-[100dvh] flex-col items-center justify-start">
        <motion.div
          className="absolute inset-0 z-0 h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 - scrollProgress }}
          transition={{ duration: 0.1 }}
        >
          <img
            src={bgImageSrc}
            alt="Background"
            className="h-screen w-screen object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#050505]/55" />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full flex-col items-center">
          <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center">
            <div
              className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl"
              style={{
                width: `${mediaWidth}px`,
                height: `${mediaHeight}px`,
                maxWidth: "95vw",
                maxHeight: "86vh",
                boxShadow: "0 0 70px rgba(185,151,91,0.22)",
              }}
            >
              {mediaType === "spline" ? (
                <div className="relative h-full w-full bg-black">
                  <SplineScene scene={mediaSrc} className="h-full w-full" />

                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-3xl bg-black/10"
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 0.25 - scrollProgress * 0.15 }}
                  />
                </div>
              ) : mediaType === "video" ? (
                <div className="relative h-full w-full pointer-events-none">
                  <video
                    src={mediaSrc}
                    poster={posterSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="h-full w-full rounded-3xl object-cover"
                    controls={false}
                  />

                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-black/40"
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 0.55 - scrollProgress * 0.3 }}
                  />
                </div>
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={mediaSrc}
                    alt={title || "Media"}
                    className="h-full w-full rounded-3xl object-cover"
                  />

                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-black/45"
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 0.7 - scrollProgress * 0.3 }}
                  />
                </div>
              )}

              <div className="relative z-10 mt-5 flex flex-col items-center text-center">
                {date && (
                  <p
                    className="text-sm uppercase tracking-[0.35em] text-[#B9975B]"
                    style={{ transform: `translateX(-${textTranslateX}vw)` }}
                  >
                    {date}
                  </p>
                )}

                {scrollToExpand && (
                  <p
                    className="mt-2 text-xs uppercase tracking-[0.3em] text-[#F5F1E8]/70"
                    style={{ transform: `translateX(${textTranslateX}vw)` }}
                  >
                    {scrollToExpand}
                  </p>
                )}
              </div>
            </div>

            <div
              className={`relative z-10 flex w-full flex-col items-center justify-center gap-4 text-center ${
                textBlend ? "mix-blend-difference" : ""
              }`}
            >
              <motion.h2
                className="font-serif text-6xl font-bold leading-none text-[#F5F1E8] md:text-8xl lg:text-9xl"
                style={{ transform: `translateX(-${textTranslateX}vw)` }}
              >
                {firstWord}
              </motion.h2>

              <motion.h2
                className="font-serif text-6xl font-bold leading-none text-[#D6C7A8] md:text-8xl lg:text-9xl"
                style={{ transform: `translateX(${textTranslateX}vw)` }}
              >
                {restOfTitle}
              </motion.h2>
            </div>
          </div>

          <motion.section
            className="w-full px-6 py-16 md:px-16 md:py-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: showContent ? 1 : 0 }}
            transition={{ duration: 0.7 }}
          >
            {children}
          </motion.section>
        </div>
      </section>
    </div>
  );
}