import { c as create_ssr_component, v as validate_component } from "../../../../chunks/ssr.js";
import Page_1$1 from "../_page.svelte.js";
const Page_1 = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { data } = $$props;
  let { form } = $$props;
  if ($$props.data === void 0 && $$bindings.data && data !== void 0) $$bindings.data(data);
  if ($$props.form === void 0 && $$bindings.form && form !== void 0) $$bindings.form(form);
  return `${validate_component(Page_1$1, "Page").$$render($$result, { data, form }, {}, {})}`;
});
export {
  Page_1 as default
};
