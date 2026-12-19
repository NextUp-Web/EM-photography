"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createDataAttribute, enableVisualEditing, type HistoryAdapterNavigate } from "@sanity/visual-editing";

/* Only mounted for an editor in the Studio's preview — in Draft Mode, or simply inside the Studio's
   frame (a browser that blocks the cookie of a framed site still connects, and click-to-edit works).
   - connects the page to the Studio so it can show click-to-edit outlines;
   - marks every editable text with the field it comes from;
   - re-reads the editor's draft every few seconds, so a change shows up as it is typed. */

const DOCUMENT = { id: "site-texts", type: "texts" };
const REFRESH_MS = 2500;

/** "stories.i-and-e.name" on the site is "stories.i_and_e.name" in the document. */
const fieldOf = (marker: string, lang: string) => {
  const parts = marker.split(".");
  if (parts[0] === "stories" && parts[1]) parts[1] = parts[1].replace(/-/g, "_");
  return `${parts.join(".")}.${lang}`;
};

type PreviewBridgeProps = {
  /** Draft Mode is on: the editor's unpublished words are shown and re-read as she types. */
  draft: boolean;
  /** The page sits in the Studio's frame. */
  framed: boolean;
};

export default function PreviewBridge({ draft, framed }: PreviewBridgeProps) {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams().toString();

  // The connection to the Studio, and the Studio steering this frame.
  useEffect(() => {
    let navigate: HistoryAdapterNavigate | undefined;
    const disable = enableVisualEditing({
      zIndex: 1000,
      refresh: () => {
        router.refresh();
        return Promise.resolve();
      },
      history: {
        subscribe(callback) {
          navigate = callback;
          callback({ type: "push", url: `${window.location.pathname}${window.location.search}` });
          return () => {
            navigate = undefined;
          };
        },
        update(update) {
          if (update.type === "push") router.push(update.url);
          else if (update.type === "replace") router.replace(update.url);
          else router.back();
        },
      },
    });
    (window as unknown as { __emNavigate?: HistoryAdapterNavigate }).__emNavigate = (u) => navigate?.(u);
    return () => disable();
  }, [router]);

  // Tell the Studio which page the frame shows.
  useEffect(() => {
    (window as unknown as { __emNavigate?: HistoryAdapterNavigate }).__emNavigate?.({
      type: "push",
      url: `${pathname}${search ? `?${search}` : ""}`,
    });
  }, [pathname, search]);

  // Mark each text with its field in the document (the page's language comes from <html lang>).
  useEffect(() => {
    const lang = document.documentElement.lang.toLowerCase().startsWith("fr") ? "fr" : "en";
    const mark = () => {
      document.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
        const marker = el.dataset.t;
        if (!marker || el.hasAttribute("data-sanity")) return;
        el.setAttribute("data-sanity", createDataAttribute({ ...DOCUMENT, path: fieldOf(marker, lang) }).toString());
      });
    };
    mark();
    const observer = new MutationObserver(mark);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname]);

  // The draft is re-read while the tab is on screen.
  useEffect(() => {
    if (!draft) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [router, draft]);

  if (framed || !draft) return null;
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- a route handler, not a page
    <a
      href="/api/draft/disable"
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 2000,
        padding: "10px 16px",
        borderRadius: 999,
        background: "#111",
        color: "#fff",
        font: "13px/1 system-ui, sans-serif",
      }}
    >
      Quitter l’aperçu
    </a>
  );
}
