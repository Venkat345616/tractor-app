import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

export default function useMouseTilt() {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawSpecularX = useMotionValue(50);
  const rawSpecularY = useMotionValue(50);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.55 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.55 });
  const springSpecularX = useSpring(rawSpecularX, { stiffness: 160, damping: 24 });
  const springSpecularY = useSpring(rawSpecularY, { stiffness: 160, damping: 24 });
  const specularX = useTransform(springSpecularX, (value) => `${value}%`);
  const specularY = useTransform(springSpecularY, (value) => `${value}%`);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    let coarse = coarseQuery.matches;

    const updateCoarse = () => {
      coarse = coarseQuery.matches;
      if (coarse) {
        rawX.set(0);
        rawY.set(0);
      }
    };
    const handleMove = (event) => {
      if (coarse) return;
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      rawY.set((x - 0.5) * 6);
      rawX.set(-(y - 0.5) * 6);
      rawSpecularX.set(x * 100);
      rawSpecularY.set(y * 100);
    };
    const reset = () => {
      rawX.set(0);
      rawY.set(0);
      rawSpecularX.set(50);
      rawSpecularY.set(50);
    };

    coarseQuery.addEventListener?.("change", updateCoarse);
    node.addEventListener("mousemove", handleMove);
    node.addEventListener("mouseleave", reset);
    return () => {
      coarseQuery.removeEventListener?.("change", updateCoarse);
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", reset);
    };
  }, [rawX, rawY, rawSpecularX, rawSpecularY]);

  return { ref, rotateX, rotateY, specularX, specularY };
}
