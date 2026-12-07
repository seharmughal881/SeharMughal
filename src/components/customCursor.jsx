import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

// Must match the media query in index.css that hides the native cursor.
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorBorderRef = useRef(null);
  const [enabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia(FINE_POINTER_QUERY).matches
  );

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const cursorBorder = cursorBorderRef.current;

    gsap.set([cursor, cursorBorder], { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3.out" });
    const xToBorder = gsap.quickTo(cursorBorder, "x", { duration: 0.5, ease: "power3.out" });
    const yToBorder = gsap.quickTo(cursorBorder, "y", { duration: 0.5, ease: "power3.out" });

    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xToBorder(e.clientX);
      yToBorder(e.clientY);
    };
    const handleMouseDown = () => gsap.to([cursor, cursorBorder], { scale: 0.6, duration: 0.2 });
    const handleMouseUp = () => gsap.to([cursor, cursorBorder], { scale: 1, duration: 0.2 });

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      gsap.killTweensOf([cursor, cursorBorder]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 h-[20px] w-[20px] bg-white rounded-full pointer-events-none z-[999] mix-blend-difference"
      />
      {/* Cursor Border */}
      <div
        ref={cursorBorderRef}
        className="fixed top-0 left-0 w-[40px] h-[40px] border rounded-full border-white pointer-events-none z-[999] mix-blend-difference opacity-50"
      />
    </>
  );
};

export default CustomCursor;
