"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetPath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

interface AtmosphericCloudsProps {
  variant?: "hero-transition" | "section-fog-top" | "section-fog-bottom";
  className?: string;
}

/**
 * Horizontally seamless volumetric cloud layer.
 * Uses CSS repeat-x with fixed tile aspect width (1440px) so the periodic
 * fBM texture is NEVER cropped on mobile or ultrawide screens (zero vertical seams).
 */
function CloudRibbon({
  src,
  trackClass,
  heightClass,
  opacityClass,
  positionClass,
}: {
  src: string;
  trackClass: string;
  heightClass: string;
  opacityClass: string;
  positionClass: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 overflow-hidden ${positionClass} ${heightClass} ${opacityClass}`}
    >
      <div
        className={`h-full w-[4320px] ${trackClass}`}
        style={{
          backgroundImage: `url("${src}")`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "left bottom",
          backgroundSize: "1440px 100%",
        }}
      />
    </div>
  );
}

const TOP_FEATHER_MASK: React.CSSProperties = {
  maskImage:
    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, rgba(0,0,0,0.92) 48%, black 100%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, rgba(0,0,0,0.92) 48%, black 100%)",
};

export function AtmosphericClouds({
  variant = "hero-transition",
  className = "",
}: AtmosphericCloudsProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fgParallaxRef = useRef<HTMLDivElement>(null);
  const midParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "hero-transition") return;
    const root = wrapRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (fgParallaxRef.current) {
          gsap.fromTo(
            fgParallaxRef.current,
            { yPercent: 5 },
            {
              yPercent: -7,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }
        if (midParallaxRef.current) {
          gsap.fromTo(
            midParallaxRef.current,
            { yPercent: 9 },
            {
              yPercent: -3,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          );
        }
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [variant]);

  if (variant === "section-fog-top") {
    return (
      <div
        aria-hidden="true"
        style={TOP_FEATHER_MASK}
        className={`pointer-events-none relative -mt-20 sm:-mt-28 h-28 sm:h-40 w-full overflow-hidden z-20 ${className}`}
      >
        <CloudRibbon
          src={assetPath("/images/clouds/cloud-layer-4.webp")}
          trackClass="cloud-track-l4"
          heightClass="h-full"
          opacityClass="opacity-65 cloud-breathe"
          positionClass="bottom-0"
        />
        <CloudRibbon
          src={assetPath("/images/clouds/cloud-layer-3.webp")}
          trackClass="cloud-track-l3"
          heightClass="h-[92%]"
          opacityClass="opacity-50"
          positionClass="bottom-0"
        />
      </div>
    );
  }

  if (variant === "section-fog-bottom") {
    return (
      <div
        aria-hidden="true"
        style={TOP_FEATHER_MASK}
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-48 overflow-hidden z-20 ${className}`}
      >
        <CloudRibbon
          src={assetPath("/images/clouds/cloud-layer-4.webp")}
          trackClass="cloud-track-l4"
          heightClass="h-full"
          opacityClass="opacity-50 cloud-breathe"
          positionClass="bottom-0"
        />
        <CloudRibbon
          src={assetPath("/images/clouds/cloud-layer-2.webp")}
          trackClass="cloud-track-l2"
          heightClass="h-[85%]"
          opacityClass="opacity-40"
          positionClass="bottom-0"
        />
      </div>
    );
  }

  // Signature 4-Layer Hero-to-Cream Realistic Cloud Bank Transition
  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={TOP_FEATHER_MASK}
      className={`pointer-events-none relative -mt-20 sm:-mt-28 lg:-mt-32 h-32 sm:h-40 lg:h-48 w-full overflow-hidden z-20 select-none ${className}`}
    >
      {/* Layer 4: Fine atmospheric haze softening the lower mountain ridge */}
      <CloudRibbon
        src={assetPath("/images/clouds/cloud-layer-4.webp")}
        trackClass="cloud-track-l4"
        heightClass="h-[90%]"
        opacityClass="opacity-70 cloud-breathe"
        positionClass="top-0"
      />

      {/* Layer 3: Distant soft highland mist drifting left-to-right */}
      <CloudRibbon
        src={assetPath("/images/clouds/cloud-layer-3.webp")}
        trackClass="cloud-track-l3"
        heightClass="h-[86%]"
        opacityClass="opacity-75"
        positionClass="bottom-10 sm:bottom-14"
      />

      {/* Layer 2: Medium-density volumetric clouds moving in the opposite direction */}
      <div ref={midParallaxRef} className="absolute inset-0 will-change-transform">
        <CloudRibbon
          src={assetPath("/images/clouds/cloud-layer-2.webp")}
          trackClass="cloud-track-l2"
          heightClass="h-[88%]"
          opacityClass="opacity-90"
          positionClass="bottom-4 sm:bottom-6"
        />
      </div>

      {/* Layer 1: Dense foreground rolling cumulus clouds merging seamlessly into Warm Cream (#F5EFE5) */}
      <div ref={fgParallaxRef} className="absolute inset-0 will-change-transform">
        <CloudRibbon
          src={assetPath("/images/clouds/cloud-layer-1.webp")}
          trackClass="cloud-track-l1"
          heightClass="h-[84%]"
          opacityClass="opacity-100"
          positionClass="bottom-[-6px]"
        />
      </div>

      {/* Seamless solid Warm Cream floor fuse so zero horizontal seam ever appears */}
      <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-cream via-cream/95 to-transparent" />
    </div>
  );
}
