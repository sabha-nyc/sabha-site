"use client";

import { createElement as h, useEffect, useRef } from "react";

/**
 * A silent, looping background video that actually autoplays on phones.
 *
 * React never writes the `muted` attribute into server-rendered HTML (it only
 * sets the property after hydration), and iOS Safari refuses to autoplay a
 * <video> whose markup isn't muted. So the tag is written as raw HTML with
 * `muted` in it, and play() is nudged again once the page is live. If the
 * phone still blocks it (Low Power Mode does), the first tap anywhere starts it.
 */
export function LoopVideo({ src, poster, className }: { src: string; poster: string; className: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(function () {
    const video = wrap.current?.querySelector("video");
    if (!video) return;
    video.muted = true;

    function start() {
      video!.play().catch(function () {});
    }
    start();

    document.addEventListener("touchstart", start, { once: true, passive: true });
    document.addEventListener("click", start, { once: true });
    return function () {
      document.removeEventListener("touchstart", start);
      document.removeEventListener("click", start);
    };
  }, []);

  const tag =
    `<video class="${className}" src="${src}" poster="${poster}" ` +
    `autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture></video>`;

  return h("div", {
    ref: wrap,
    className: "film-box",
    dangerouslySetInnerHTML: { __html: tag },
  });
}
