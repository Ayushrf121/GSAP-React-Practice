import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLocation } from "react-router-dom";

export default function Stairs() {
  const location = useLocation();
  const containerRef = useRef(null);
  const stairsRef = useRef([]);

  useGSAP(() => {

    const stairs = stairsRef.current.filter(Boolean);
    if (!containerRef.current || stairs.length === 0) return;

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(containerRef.current, { display: "none" });
          gsap.set(stairs, { y: "-100%" });
        }
      });

      gsap.set(containerRef.current, { display: "block" });
      gsap.set(stairs, { y: "-100%" });

      tl.to(stairs, {
        y: "0%",
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1
      })
      .to({}, { duration: 0.5 })
      .to(stairs, {
        y: "100%",
        duration: 0.5,
        ease: "power2.in",
        stagger: 0.1
      });

    }, containerRef);

    return () => ctx.revert();  

  }, [location.pathname]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 pointer-events-none"
      style={{ display: "none" }}
    >
      <div className="h-full w-full flex">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) stairsRef.current[i] = el;
            }}
            className="h-full w-1/5 bg-black"
          />
        ))}
      </div>
    </div>
  );
}