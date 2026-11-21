import { useMemo } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

type FadeVideoProps = {
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  framerProps?: Variants;
  src: string;
  poster?: string; // Optional: Image to show before the video loads
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
};

export function FadeVideo({
  direction = "up",
  className,
  framerProps = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { type: "spring" } },
  },
  src,
  poster,
  controls = true,
  autoPlay = false,
  loop = false,
}: FadeVideoProps) {
  const reduceMotion = useReducedMotion();
  const directionOffset = useMemo(() => {
    const map = { up: 10, down: -10, left: -10, right: 10 };
    return map[direction];
  }, [direction]);

  const axis = direction === "up" || direction === "down" ? "y" : "x";

  const FADE_ANIMATION_VARIANTS = useMemo(() => {
    const { hidden, show, ...rest } = framerProps as {
      [name: string]: { [name: string]: number; opacity: number };
    };

    return {
      ...rest,
      hidden: {
        ...(hidden ?? {}),
        opacity: hidden?.opacity ?? 0,
        [axis]: hidden?.[axis] ?? directionOffset,
      },
      show: {
        ...(show ?? {}),
        opacity: show?.opacity ?? 1,
        [axis]: show?.[axis] ?? 0,
      },
    };
  }, [directionOffset, axis, framerProps]);

  return (
    <motion.div initial="hidden" animate="show" variants={FADE_ANIMATION_VARIANTS} className={className}>
      <motion.video src={src} poster={poster} controls={controls} playsInline preload="metadata" autoPlay={autoPlay && !reduceMotion} loop={loop} className={className} muted style={{ width: "100%", height: "100%", objectFit: "cover", translateY: directionOffset }} />
    </motion.div>
  );
}
