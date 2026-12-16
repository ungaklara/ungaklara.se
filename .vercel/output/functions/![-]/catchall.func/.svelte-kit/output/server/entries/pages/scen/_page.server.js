import { c as createClient } from "../../../chunks/prismic.js";
import { filter } from "@prismicio/client";
import { e as error } from "../../../chunks/index.js";
import { g as getProduction } from "../../../chunks/tickster.js";
const PAGE_SIZE = 12;
async function load(event) {
  const { fetch, request, url } = event;
  const { page } = Object.fromEntries(url.searchParams);
  const client = createClient({ fetch, request });
  try {
    const [_page, { events, index, total }] = await Promise.all([
      client.getSingle("events"),
      // @ts-ignore
      getPage(+page || 1)
    ]);
    return { page: _page, events, index, total };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    error(500, message);
  }
  async function getPage(page2) {
    const response = await client.get({
      page: page2,
      pageSize: PAGE_SIZE,
      filters: [
        filter.at("document.type", "event"),
        filter.dateAfter("my.event.archive_on", Date.now())
      ],
      orderings: [
        {
          field: "document.first_publication_date",
          direction: "desc"
        }
      ]
    });
    const events = await Promise.all(
      response.results.map(async (doc) => {
        const production = await getProduction(doc.data.buy_link.url, event);
        return { ...doc, production };
      })
    );
    return {
      index: response.page,
      total: response.total_pages,
      events
    };
  }
}
export {
  load
};
