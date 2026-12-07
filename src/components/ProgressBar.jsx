import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const colorFor = (progress) => {
  if (progress > 0.75) return "#7E22CE";
  if (progress > 0.5) return "#A855F7";
  if (progress > 0.1) return "#B53389";
  return "#C54BBC";
};

const ProgressBar = () => {
  const progressFillRef = useRef(null);

  useEffect(() => {
    const fill = progressFillRef.current;
    let currentColor = null;

    const ctx = gsap.context(() => {
      gsap.to(fill, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
          onUpdate: (self) => {
            // Only tween the colour when crossing a threshold, not on every scroll tick.
            const next = colorFor(self.progress);
            if (next !== currentColor) {
              currentColor = next;
              gsap.to(fill, { backgroundColor: next, duration: 0.5, overwrite: "auto" });
            }
          },
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[5px] bg-violet-100 dark:bg-gray-800 z-50">
      <div ref={progressFillRef} className="h-full bg-[#C54BBC]" style={{ width: "0%" }} />
    </div>
  );
};

export default ProgressBar;
