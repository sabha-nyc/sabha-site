import { createElement as h } from "react";
import { Logo } from "@/components/Logo";

export const metadata = { title: "Sabha" };

/**
 * A standalone video page at /video: the video in the same narrow centred
 * column as the dinner page, with the logo (same size, in white) laid over
 * its centre. The overlay is done in CSS — the video file itself is untouched.
 * Not linked from anywhere on the site — reachable only by direct URL — and
 * touches no database, so it stays up even if Supabase is down.
 */
export default function VideoPage() {
  return h(
    "main",
    { className: "scr scr--wide" },
    h(
      "div",
      { className: "film-wrap" },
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
      h("div", { className: "film-logo" }, h(Logo, { reversed: true }))
    ),
    h("div", { className: "grow" })
  );
}
