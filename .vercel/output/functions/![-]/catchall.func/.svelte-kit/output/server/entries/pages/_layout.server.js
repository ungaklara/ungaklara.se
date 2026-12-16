import { c as createClient } from "../../chunks/prismic.js";
import { cookie } from "@prismicio/client";
import { e as error } from "../../chunks/index.js";
async function load({ fetch, request, cookies }) {
  try {
    const client = createClient({ fetch, request });
    const settings = await client.getSingle("settings");
    const previewToken = cookies.get(cookie.preview);
    return { settings, previewToken };
  } catch (err) {
    error(404, "Not found");
  }
}
export {
  load
};
