import { c as create_ssr_component, s as subscribe, v as validate_component, e as each } from "../../../../chunks/ssr.js";
import { asText } from "@prismicio/client";
import { p as page, H as Html } from "../../../../chunks/Html.js";
import { G as Grid, a as GridCell, C as Card } from "../../../../chunks/Card.js";
import { R as RichText } from "../../../../chunks/Framed.js";
import { r as resolve } from "../../../../chunks/prismic.js";
import Page$1 from "../_page.svelte.js";
import { asImageWidthSrcSet } from "@prismicio/helpers";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let tag;
  let period;
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let { data } = $$props;
  function image(props) {
    if (!props.url) return null;
    const sources = asImageWidthSrcSet(props, { widths: [400, 600, 900], ar: "1:1" });
    return {
      srcset: sources?.srcset,
      sizes: "(min-width: 600px) 33vw, 100vw",
      alt: props.alt || "",
      src: sources?.src,
      width: props.dimensions.width,
      height: props.dimensions.width
    };
  }
  if ($$props.data === void 0 && $$bindings.data && data !== void 0) $$bindings.data(data);
  tag = $page.url.searchParams.get("tag");
  period = $page.url.searchParams.get("period");
  $$unsubscribe_page();
  return `${validate_component(Page$1, "Scen").$$render($$result, { data, period, tag, tab: "arkiv" }, {}, {
    default: () => {
      return `${validate_component(Grid, "Grid").$$render(
        $$result,
        {
          ordered: true,
          appear: true,
          size: { xs: "1of2", md: "1of3", lg: "1of4" }
        },
        {},
        {
          default: () => {
            return `${each(data.events, (event) => {
              return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                default: () => {
                  return `${validate_component(Card, "Card").$$render(
                    $$result,
                    {
                      shrink: true,
                      clamp: 4,
                      title: asText(event.data.title),
                      image: image(event.data.poster),
                      link: {
                        href: resolve(event),
                        text: event.data.cta || "Läs mer"
                      }
                    },
                    {},
                    {
                      default: () => {
                        return `${validate_component(Html, "Html").$$render($$result, {}, {}, {
                          default: () => {
                            return `${validate_component(RichText, "RichText").$$render($$result, { content: event.data.description }, {}, {})} `;
                          }
                        })} `;
                      }
                    }
                  )} `;
                }
              })}`;
            })}`;
          }
        }
      )}`;
    }
  })}`;
});
export {
  Page as default
};
