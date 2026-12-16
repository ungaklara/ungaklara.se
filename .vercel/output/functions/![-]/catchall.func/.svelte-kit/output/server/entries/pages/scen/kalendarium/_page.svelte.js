import { c as create_ssr_component, v as validate_component } from "../../../../chunks/ssr.js";
import { C as Calendar } from "../../../../chunks/Calendar.js";
import Page$1 from "../_page.svelte.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { data } = $$props;
  if ($$props.data === void 0 && $$bindings.data && data !== void 0) $$bindings.data(data);
  return `${!data.events?.length ? `${validate_component(Page$1, "Scen").$$render($$result, { data, tab: "kalendarium" }, {}, {})}` : `${validate_component(Page$1, "Scen").$$render($$result, { data, tab: "kalendarium" }, {}, {
    default: () => {
      return `<div class="u-spaceSm">${validate_component(Calendar, "Calendar").$$render($$result, { events: data.events }, {}, {})}</div>`;
    }
  })}`}`;
});
export {
  Page as default
};
