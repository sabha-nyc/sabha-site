import { createElement as h } from "react";
import { Logo } from "@/components/Logo";

export const metadata = { title: "Sabha" };

/**
 * A standalone video page at /video. Same shell as the dinner page (logo on
 * top, narrow centred column) with the video in place of the panels.
 * Not linked from anywhere on the site — reachable only by direct URL — and
 * touches no database, so it stays up even if Supabase is down.
 */
export default function VideoPage() {
  return h(
    "main",
    { className: "scr scr--wide" },
    h(Logo, null),
    h("video", {
      className: "film",
      src: "/video/sabha.mp4",
      poster: "/video/poster.jpg",
      autoPlay: true,
      muted: true,
      loop: true,
      playsInline: true,
      preload: "auto",
    }),
    h("div", { className: "grow" })
  );
}
