"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import HeroPoster from "./HeroPoster";
import styles from "./HeroMolecule.module.css";

// Three.js is loaded in its own chunk, only in the browser.
const MoleculeCanvas = dynamic(() => import("./MoleculeCanvas"), { ssr: false });

function createMediaQueryStore(query, serverValue) {
  return {
    subscribe(callback) {
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    getSnapshot: () => window.matchMedia(query).matches,
    getServerSnapshot: () => serverValue,
  };
}

const reducedMotionStore = createMediaQueryStore("(prefers-reduced-motion: reduce)", true);
const compactStore = createMediaQueryStore("(max-width: 767px)", false);

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero molecule: shows the static poster first, then loads the 3D scene when
 * the browser is idle. The scene pauses when it scrolls out of view.
 */
export default function HeroMolecule({ className }) {
  const stageRef = useRef(null);
  const prefersReducedMotion = useSyncExternalStore(
    reducedMotionStore.subscribe,
    reducedMotionStore.getSnapshot,
    reducedMotionStore.getServerSnapshot
  );
  const isCompact = useSyncExternalStore(
    compactStore.subscribe,
    compactStore.getSnapshot,
    compactStore.getServerSnapshot
  );

  const [canMount, setCanMount] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isReady, setIsReady] = useState(false);

  // Waits for an idle moment so the 3D scene never delays the page content.
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const start = () => setCanMount(supportsWebGL());

    if ("requestIdleCallback" in window) {
      const handle = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(handle);
    }

    const timer = window.setTimeout(start, 1200);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  // Pauses rendering while the hero is off screen.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: "100px",
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const showCanvas = canMount && !prefersReducedMotion;

  return (
    <div ref={stageRef} className={cn(styles.stage, className)}>
      <HeroPoster className={cn(styles.poster, showCanvas && isReady && styles.hidden)} />

      {showCanvas ? (
        <div className={cn(styles.canvas, isReady && styles.visible)}>
          <MoleculeCanvas
            isActive={isVisible}
            isCompact={isCompact}
            onReady={() => setIsReady(true)}
          />
        </div>
      ) : null}
    </div>
  );
}