import { createElement as h } from "react";
import type { Viewport } from "next";
import { Logo } from "@/components/Logo";
import { LoopVideo } from "@/components/LoopVideo";

export const metadata = { title: "Sabha" };

// Edge to edge on phones, with dark browser chrome around the video.
export const viewport: Viewport = {
  themeColor: "#000000",
  viewportFit: "cover",
};

/**
 * A standalone video page at /video: the video fills the whole screen, with
 * the logo (same size, in white) laid over its centre. The overlay is done in
 * CSS — the video file itself is untouched.
 * Not linked from anywhere on the site — reachable only by direct URL — and
 * touches no database, so it stays up even if Supabase is down.
 */
export default function VideoPage() {
  return h(
    "main",
    { className: "film-page" },
    h(LoopVideo, { src: "/video/sabha.mp4", poster: "/video/poster.jpg", className: "film" }),
    h("div", { className: "film-logo" }, h(Logo, { reversed: true }))
  );
}
