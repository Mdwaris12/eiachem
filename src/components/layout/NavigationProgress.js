"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { NAVIGATION_START_EVENT } from "@/lib/navigation-progress";
import styles from "./NavigationProgress.module.css";

function isInternalNavigation(event) {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;

  const anchor = event.target.closest?.("a[href]");
  if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return false;

  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return false;

  // Same page and same query (for example an in-page anchor): nothing loads.
  return url.pathname + url.search !== window.location.pathname + window.location.search;
}

/**
 * Thin bar at the top of the page while the next page loads.
 * The bar is shown from the moment a link is clicked (or a filter starts a
 * navigation) until the URL changes.
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  // The route that was showing when loading started. Loading ends as soon
  // as the route changes, so no extra state update is needed.
  const [startedOn, setStartedOn] = useState(null);
  const isLoading = startedOn !== null && startedOn === routeKey;

  useEffect(() => {
    const start = () => {
      // Same format as routeKey, so the comparison works for encoded queries too.
      const query = new URLSearchParams(window.location.search).toString();
      setStartedOn(`${window.location.pathname}?${query}`);
    };
    const handleClick = (event) => {
      if (isInternalNavigation(event)) start();
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener(NAVIGATION_START_EVENT, start);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener(NAVIGATION_START_EVENT, start);
    };
  }, []);

  return (
    <div className={styles.track} data-loading={isLoading} aria-hidden="true">
      <div key={isLoading ? startedOn : "idle"} className={styles.bar} />
    </div>
  );
}