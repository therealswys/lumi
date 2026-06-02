"use client";
import { useEffect } from "react";

const HEADER_OFFSET = 88;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function scrollToY(targetY) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = Math.min(650, Math.max(280, Math.abs(distance) * 0.35));
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo({
      top: startY + distance * easeOutCubic(progress),
      left: 0,
      behavior: "auto",
    });

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

export default function SmoothHashScroll() {
  useEffect(() => {
    function onClick(event) {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target.closest?.("a[href]");
      if (!link || link.target || link.hasAttribute("download")) {
        return;
      }

      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) {
        return;
      }

      if (!url.hash) {
        return;
      }

      const id = decodeURIComponent(url.hash.slice(1));
      const target = id ? document.getElementById(id) : document.body;
      if (!target) {
        return;
      }

      event.preventDefault();

      const targetY =
        target === document.body
          ? 0
          : Math.max(
              0,
              target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
            );

      scrollToY(targetY);
      window.history.pushState(null, "", url.hash);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
