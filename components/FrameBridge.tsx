"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/* loaded only when needed: the public site never downloads the editor's code */
const PreviewBridge = dynamic(() => import("./PreviewBridge"), { ssr: false });

/* Mounts the Studio connection when the page is in the Studio's preview.
   Draft Mode needs a cookie that some browsers (Safari, strict settings) refuse for a framed site;
   being inside a frame is enough to connect, so the editor never meets "Unable to connect".
   A visitor on the public site is never framed and never in Draft Mode: nothing is loaded. */
export default function FrameBridge({ draft }: { draft: boolean }) {
  const [framed, setFramed] = useState<boolean | null>(null);
  useEffect(() => setFramed(window.self !== window.top), []);
  if (framed === null || (!draft && !framed)) return null;
  return <PreviewBridge draft={draft} framed={framed} />;
}
