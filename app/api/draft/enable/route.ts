import { createClient } from "@sanity/client";
import { validatePreviewUrl } from "@sanity/preview-url-secret";
import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";

/* The Studio opens this address to start its preview. The request carries a
   one-time secret that only the Studio can create; anything else is refused,
   so nobody else can read the unpublished words. */
export async function GET(request: Request) {
  const token = process.env.SANITY_API_READ_TOKEN;
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!token || !projectId) return new Response("L'aperçu n'est pas configuré.", { status: 501 });

  const client = createClient({
    projectId,
    dataset: process.env.SANITY_DATASET || "production",
    apiVersion: "2025-01-01",
    useCdn: false,
    token,
  });

  const { isValid, redirectTo = "/" } = await validatePreviewUrl(client, request.url);
  if (!isValid) return new Response("Lien d'aperçu invalide.", { status: 401 });

  const draft = await draftMode();
  draft.enable();

  // The preview sits in a frame on another site: the cookie must be allowed there.
  const jar = await cookies();
  const bypass = jar.get("__prerender_bypass");
  if (bypass) {
    jar.set({
      name: "__prerender_bypass",
      value: bypass.value,
      httpOnly: true,
      path: "/",
      secure: true,
      sameSite: "none",
      partitioned: true,
    });
  }

  redirect(redirectTo);
}
