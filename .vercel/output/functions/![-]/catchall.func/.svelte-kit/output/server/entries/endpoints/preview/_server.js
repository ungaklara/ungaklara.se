import { createClient, cookie } from "@prismicio/client";
import { r as redirect } from "../../../chunks/index.js";
import { r as resolve } from "../../../chunks/prismic.js";
async function GET({ url, cookies }) {
  const { token, documentId } = Object.fromEntries(url.searchParams);
  const client = createClient("unga-klara", { fetch });
  const href = await client.resolvePreviewURL({
    linkResolver: resolve,
    defaultURL: "/",
    documentID: documentId,
    previewToken: token
  });
  cookies.set(cookie.preview, token, {
    maxAge: 60 * 60 * 12,
    httpOnly: false,
    path: "/"
  });
  redirect(302, href);
}
export {
  GET
};
