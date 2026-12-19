"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  createDataAttribute,
  type HistoryAdapter,
  type HistoryAdapterNavigate,
} from "@sanity/visual-editing";
import { VisualEditing, useOptimistic } from "@sanity/visual-editing/react";
import { applyLiveStyles, applyLiveTexts } from "@/lib/sanity/live";

/* Only mounted for an editor in the Studio's preview — in Draft Mode, or simply inside the Studio's
   frame (a browser that blocks the cookie of a framed site still connects, and click-to-edit works).
   - connects the page to the Studio so it can show click-to-edit outlines;
   - marks every editable text with the field it comes from;
   - shows what she types at once (no reload): the Studio sends each change and the page's texts follow;
   - re-reads the draft now and then, so everything else catches up. */

const DOCUMENT = { id: "site-texts", type: "texts" };
const REFRESH_MS = 12000;

/** "stories.i-and-e.name" on the site is "stories.i_and_e.name" in the document. */
const fieldOf = (marker: string, lang: string) => {
  const parts = marker.split(".");
  if (parts[0] === "stories" && parts[1])
    parts[1] = parts[1].replace(/-/g, "_");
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

  // The Studio steering this frame (page changes) and the frame telling the Studio where it is.
  const navigateRef = useMemo<{ current?: HistoryAdapterNavigate }>(
    () => ({}),
    [],
  );
  const history = useMemo<HistoryAdapter>(
    () => ({
      subscribe(callback) {
        navigateRef.current = callback;
        callback({
          type: "push",
          url: `${window.location.pathname}${window.location.search}`,
        });
        return () => {
          navigateRef.current = undefined;
        };
      },
      update(update) {
        if (update.type === "push") router.push(update.url);
        else if (update.type === "replace") router.replace(update.url);
        else router.back();
      },
    }),
    [router, navigateRef],
  );

  // What she types, as the Studio sends it: the last document it sent stays until she leaves.
  const optimistic = useOptimistic<
    Record<string, unknown> | null,
    Record<string, unknown>
  >(null, (state, action) =>
    action.originalId === DOCUMENT.id || action.id === DOCUMENT.id
      ? action.document
      : state,
  );
  const [live, setLive] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    if (optimistic) setLive(optimistic);
  }, [optimistic]);

  // In the Studio's frame: the 12 columns and the middle axis drawn over the free sections.
  useEffect(() => {
    if (!framed) return;
    document.documentElement.classList.add("em-guides");
    return () => document.documentElement.classList.remove("em-guides");
  }, [framed]);

  // A free section or the order of the sections changed: the page is drawn again from the draft.
  const layoutKey = live ? JSON.stringify([live.gridSections ?? null, live.addedSections ?? null]) : "";
  useEffect(() => {
    if (!layoutKey || !draft) return;
    const timer = window.setTimeout(() => router.refresh(), 700);
    return () => window.clearTimeout(timer);
  }, [layoutKey, draft, router]);

  useEffect(() => {
    if (!live) return;
    const lang = document.documentElement.lang.toLowerCase().startsWith("fr")
      ? "fr"
      : "en";
    let frame = 0;
    const apply = () => {
      frame = 0;
      applyLiveTexts(document.body, live, lang);
      applyLiveStyles(live);
    };
    apply();
    // the page changed under it (another page, a refresh): put the texts back
    const observer = new MutationObserver(() => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [live, pathname]);

  // test hook: the same path the Studio's messages take
  useEffect(() => {
    (
      window as unknown as { __emLive?: (doc: Record<string, unknown>) => void }
    ).__emLive = (doc) => setLive(doc);
  }, []);

  // Tell the Studio which page the frame shows.
  useEffect(() => {
    navigateRef.current?.({
      type: "push",
      url: `${pathname}${search ? `?${search}` : ""}`,
    });
  }, [pathname, search, navigateRef]);

  // Mark each text with its field in the document (the page's language comes from <html lang>).
  useEffect(() => {
    const lang = document.documentElement.lang.toLowerCase().startsWith("fr")
      ? "fr"
      : "en";
    const mark = () => {
      document.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
        const marker = el.dataset.t;
        if (!marker || el.hasAttribute("data-sanity")) return;
        el.setAttribute(
          "data-sanity",
          createDataAttribute({
            ...DOCUMENT,
            path: fieldOf(marker, lang),
          }).toString(),
        );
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

  const refresh = useMemo(
    () => () => {
      router.refresh();
      return Promise.resolve();
    },
    [router],
  );
  const editing = (
    <VisualEditing portal zIndex={1000} refresh={refresh} history={history} />
  );

  if (framed || !draft) return editing;
  return (
    <>
      {editing}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a route handler, not a page */}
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
    </>
  );
}
