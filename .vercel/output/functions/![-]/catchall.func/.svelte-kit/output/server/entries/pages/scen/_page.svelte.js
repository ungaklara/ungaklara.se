import { c as create_ssr_component, e as each, b as add_attribute, d as escape, s as subscribe, k as setContext, t as set_store_value, u as createEventDispatcher, v as validate_component, q as compute_rest_props, o as getContext, g as spread, i as escape_object, h as escape_attribute_value, f as add_styles } from "../../../chunks/ssr.js";
import { p as page, n as navigating, H as Html } from "../../../chunks/Html.js";
import { asText } from "@prismicio/client";
import { h as hexToRgb } from "../../../chunks/colors.js";
import { E as Event, t as track } from "../../../chunks/Event.js";
import { B as Button, R as RichText } from "../../../chunks/Framed.js";
import { r as resolve } from "../../../chunks/prismic.js";
import { w as writable } from "../../../chunks/index2.js";
import { I as Intro } from "../../../chunks/Intro.js";
const css$4 = {
  code: ".pagination.svelte-p9b7nc{display:flex;justify-content:center;gap:0.5rem;list-style:none;margin:0;padding:0}.link.svelte-p9b7nc{display:flex;align-items:center;justify-content:center;width:2rem;height:2rem;font-weight:bold;border:solid var(--border-width);border-radius:var(--border-radius);text-decoration:none}.link[aria-current='true'].svelte-p9b7nc{color:rgb(var(--color-white));border-color:rgb(var(--color-black));background:rgb(var(--color-black))}",
  map: '{"version":3,"file":"Pagination.svelte","sources":["Pagination.svelte"],"sourcesContent":["<script>\\n  export let index\\n  export let total\\n  $: list = Array(total)\\n    .fill(null)\\n    .map((_, i) => i)\\n<\/script>\\n\\n<ol class=\\"pagination\\">\\n  {#each list as page}\\n    <li class=\\"item\\">\\n      <a\\n        on:click\\n        class=\\"link\\"\\n        href={`?page=${page + 1}`}\\n        title=\\"Gå till sida {page + 1}\\"\\n        aria-current={page + 1 === index}>\\n        {page + 1}\\n      </a>\\n    </li>\\n  {/each}\\n</ol>\\n\\n<style>\\n  .pagination {\\n    display: flex;\\n    justify-content: center;\\n    gap: 0.5rem;\\n    list-style: none;\\n    margin: 0;\\n    padding: 0;\\n  }\\n\\n  .link {\\n    display: flex;\\n    align-items: center;\\n    justify-content: center;\\n    width: 2rem;\\n    height: 2rem;\\n    font-weight: bold;\\n    border: solid var(--border-width);\\n    border-radius: var(--border-radius);\\n    text-decoration: none;\\n  }\\n\\n  .link[aria-current=\'true\'] {\\n    color: rgb(var(--color-white));\\n    border-color: rgb(var(--color-black));\\n    background: rgb(var(--color-black));\\n  }\\n</style>\\n"],"names":[],"mappings":"AAwBE,yBAAY,CACV,OAAO,CAAE,IAAI,CACb,eAAe,CAAE,MAAM,CACvB,GAAG,CAAE,MAAM,CACX,UAAU,CAAE,IAAI,CAChB,MAAM,CAAE,CAAC,CACT,OAAO,CAAE,CACX,CAEA,mBAAM,CACJ,OAAO,CAAE,IAAI,CACb,WAAW,CAAE,MAAM,CACnB,eAAe,CAAE,MAAM,CACvB,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,CACZ,WAAW,CAAE,IAAI,CACjB,MAAM,CAAE,KAAK,CAAC,IAAI,cAAc,CAAC,CACjC,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,eAAe,CAAE,IACnB,CAEA,KAAK,CAAC,YAAY,CAAC,MAAM,eAAE,CACzB,KAAK,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CAC9B,YAAY,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CACrC,UAAU,CAAE,IAAI,IAAI,aAAa,CAAC,CACpC"}'
};
const Pagination = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let list;
  let { index } = $$props;
  let { total } = $$props;
  if ($$props.index === void 0 && $$bindings.index && index !== void 0) $$bindings.index(index);
  if ($$props.total === void 0 && $$bindings.total && total !== void 0) $$bindings.total(total);
  $$result.css.add(css$4);
  list = Array(total).fill(null).map((_, i) => i);
  return `<ol class="pagination svelte-p9b7nc">${each(list, (page2) => {
    return `<li class="item"><a class="link svelte-p9b7nc"${add_attribute("href", `?page=${page2 + 1}`, 0)} title="${"Gå till sida " + escape(page2 + 1, true)}"${add_attribute("aria-current", page2 + 1 === index, 0)}>${escape(page2 + 1)}</a> </li>`;
  })} </ol>`;
});
const css$3 = {
  code: ".tablist.svelte-yoa5fd{display:flex;gap:clamp(0.5rem, 1.5vw, 1.5rem);user-select:none;margin-bottom:1.4em;margin-top:-1rem}@media(min-width: 800px){.tablist.svelte-yoa5fd{font-size:1.125rem}}",
  map: `{"version":3,"file":"Tablist.svelte","sources":["Tablist.svelte"],"sourcesContent":["<script context=\\"module\\">\\n  export const TABLIST = Symbol('TABLIST')\\n<\/script>\\n\\n<script>\\n  import { writable } from 'svelte/store'\\n  import { setContext } from 'svelte'\\n\\n  export let selected\\n\\n  const state = writable(selected)\\n  setContext(TABLIST, state)\\n\\n  $: $state = selected\\n<\/script>\\n\\n<nav class=\\"tablist\\"><slot /></nav>\\n\\n<style>\\n  .tablist {\\n    display: flex;\\n    gap: clamp(0.5rem, 1.5vw, 1.5rem);\\n    user-select: none;\\n    margin-bottom: 1.4em;\\n    margin-top: -1rem;\\n  }\\n\\n  @media (min-width: 800px) {\\n    .tablist {\\n      font-size: 1.125rem;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AAmBE,sBAAS,CACP,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,MAAM,MAAM,CAAC,CAAC,KAAK,CAAC,CAAC,MAAM,CAAC,CACjC,WAAW,CAAE,IAAI,CACjB,aAAa,CAAE,KAAK,CACpB,UAAU,CAAE,KACd,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,sBAAS,CACP,SAAS,CAAE,QACb,CACF"}`
};
const TABLIST = Symbol("TABLIST");
const Tablist = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $state, $$unsubscribe_state;
  let { selected } = $$props;
  const state = writable(selected);
  $$unsubscribe_state = subscribe(state, (value) => $state = value);
  setContext(TABLIST, state);
  if ($$props.selected === void 0 && $$bindings.selected && selected !== void 0) $$bindings.selected(selected);
  $$result.css.add(css$3);
  set_store_value(state, $state = selected, $state);
  $$unsubscribe_state();
  return `<nav class="tablist svelte-yoa5fd">${slots.default ? slots.default({}) : ``}</nav>`;
});
const css$2 = {
  code: ".filter.svelte-1z0vjb1.svelte-1z0vjb1{display:flex;flex-wrap:wrap-reverse;align-items:baseline;justify-content:space-between;margin:-0.75em 0 0.75em;user-select:none}@media(min-width: 800px){.filter.svelte-1z0vjb1.svelte-1z0vjb1{font-size:1.125rem}}.tags.svelte-1z0vjb1.svelte-1z0vjb1{flex:1 0 auto;display:inline-block;padding:0;border:0;margin:0.35em 0.5em 0.75em 0}@media(max-width: 599px){.tags.svelte-1z0vjb1.svelte-1z0vjb1{flex:1 1 100%}}.toggle.svelte-1z0vjb1.svelte-1z0vjb1{font-size:0;opacity:0;position:absolute}.label.svelte-1z0vjb1.svelte-1z0vjb1{display:inline-block;margin-right:0.6em;text-underline-offset:0.25em;text-decoration-thickness:var(--border-width);font-weight:600;font-family:var(--heading-font-family);line-height:var(--heading-line-height);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing)}.interactive.svelte-1z0vjb1.svelte-1z0vjb1:hover,.toggle.svelte-1z0vjb1:checked+.label.svelte-1z0vjb1{text-decoration:underline}.interactive.svelte-1z0vjb1.svelte-1z0vjb1{cursor:pointer}.decade.svelte-1z0vjb1.svelte-1z0vjb1{display:flex;align-items:center;margin:0.75em 0}@media(max-width: 599px){.decade.svelte-1z0vjb1.svelte-1z0vjb1{flex:1 1 100%}}.select.svelte-1z0vjb1.svelte-1z0vjb1{padding:0.5em 1em 0.5em 2em;border:0;margin-left:-0.75em;margin-right:-1em;font-weight:600;font-family:var(--heading-font-family);line-height:var(--heading-line-height);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing);background-color:transparent;background-image:url(/arrow.svg);background-position:1em 54.2%;background-size:0.7em 0.45em;background-repeat:no-repeat;border-radius:0;-webkit-appearance:none;appearance:none;width:auto}",
  map: `{"version":3,"file":"Filter.svelte","sources":["Filter.svelte"],"sourcesContent":["<script>\\n  import { createEventDispatcher } from 'svelte'\\n\\n  import Button from './Button.svelte'\\n\\n  const dispatch = createEventDispatcher()\\n  const onchange = (event) =>\\n    dispatch('select', { [event.target.name]: event.target.value })\\n\\n  const years = []\\n  const decade = String(new Date().getFullYear()).replace(/\\\\d$/, '0')\\n  for (let year = +decade; +year >= 1970; year -= 10) {\\n    years.push(String(year))\\n  }\\n\\n  export let tags = []\\n\\n  /** @type {string?} */\\n  export let tag = null\\n\\n  /** @type {string?} */\\n  export let period = null\\n<\/script>\\n\\n<form class=\\"filter\\" method=\\"GET\\">\\n  <fieldset class=\\"tags\\">\\n    <span class=\\"label\\">Visa:</span>\\n    <label class=\\"u-inlineBlock\\">\\n      <input\\n        class=\\"toggle\\"\\n        type=\\"radio\\"\\n        name=\\"tag\\"\\n        value=\\"\\"\\n        checked={!tag}\\n        on:change={onchange} />\\n      <span class=\\"label interactive\\">Alla</span>\\n    </label>\\n    {#each tags as _tag}\\n      <label class=\\"u-inlineBlock\\">\\n        <input\\n          class=\\"toggle\\"\\n          type=\\"radio\\"\\n          name=\\"tag\\"\\n          value={_tag}\\n          checked={_tag === tag}\\n          on:change={onchange} />\\n        <span class=\\"label interactive\\">{_tag}</span>\\n      </label>\\n    {/each}\\n  </fieldset>\\n  <label class=\\"decade\\">\\n    <span class=\\"label\\">Tidsperiod:</span>\\n    <select name=\\"period\\" class=\\"select\\" on:change={onchange}>\\n      <option value=\\"\\" selected={!years.includes(period)}>Allt</option>\\n      {#each years as year}\\n        <option value={year} selected={year === period}>\\n          {year}-tal\\n        </option>\\n      {/each}\\n    </select>\\n  </label>\\n  <Button type=\\"submit\\" class=\\"u-js-hiddenVisually u-nudgeMd\\">Visa</Button>\\n</form>\\n\\n<style>\\n  .filter {\\n    display: flex;\\n    flex-wrap: wrap-reverse;\\n    align-items: baseline;\\n    justify-content: space-between;\\n    margin: -0.75em 0 0.75em;\\n    user-select: none;\\n  }\\n\\n  @media (min-width: 800px) {\\n    .filter {\\n      font-size: 1.125rem;\\n    }\\n  }\\n\\n  .tags {\\n    flex: 1 0 auto;\\n    display: inline-block;\\n    padding: 0;\\n    border: 0;\\n    margin: 0.35em 0.5em 0.75em 0;\\n  }\\n\\n  @media (max-width: 599px) {\\n    .tags {\\n      flex: 1 1 100%;\\n    }\\n  }\\n\\n  .toggle {\\n    font-size: 0;\\n    opacity: 0;\\n    position: absolute;\\n  }\\n\\n  .label {\\n    display: inline-block;\\n    margin-right: 0.6em;\\n    text-underline-offset: 0.25em;\\n    text-decoration-thickness: var(--border-width);\\n    font-weight: 600;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n  }\\n\\n  .interactive:hover,\\n  .toggle:checked + .label {\\n    text-decoration: underline;\\n  }\\n\\n  .interactive {\\n    cursor: pointer;\\n  }\\n\\n  .decade {\\n    display: flex;\\n    align-items: center;\\n    margin: 0.75em 0;\\n  }\\n\\n  @media (max-width: 599px) {\\n    .decade {\\n      flex: 1 1 100%;\\n    }\\n  }\\n\\n  .select {\\n    padding: 0.5em 1em 0.5em 2em;\\n    border: 0;\\n    margin-left: -0.75em;\\n    margin-right: -1em;\\n    font-weight: 600;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n    background-color: transparent;\\n    background-image: url(/arrow.svg);\\n    background-position: 1em 54.2%;\\n    background-size: 0.7em 0.45em;\\n    background-repeat: no-repeat;\\n    border-radius: 0;\\n    -webkit-appearance: none;\\n    appearance: none;\\n    width: auto;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAiEE,qCAAQ,CACN,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,YAAY,CACvB,WAAW,CAAE,QAAQ,CACrB,eAAe,CAAE,aAAa,CAC9B,MAAM,CAAE,OAAO,CAAC,CAAC,CAAC,MAAM,CACxB,WAAW,CAAE,IACf,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qCAAQ,CACN,SAAS,CAAE,QACb,CACF,CAEA,mCAAM,CACJ,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,CACd,OAAO,CAAE,YAAY,CACrB,OAAO,CAAE,CAAC,CACV,MAAM,CAAE,CAAC,CACT,MAAM,CAAE,MAAM,CAAC,KAAK,CAAC,MAAM,CAAC,CAC9B,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,mCAAM,CACJ,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IACZ,CACF,CAEA,qCAAQ,CACN,SAAS,CAAE,CAAC,CACZ,OAAO,CAAE,CAAC,CACV,QAAQ,CAAE,QACZ,CAEA,oCAAO,CACL,OAAO,CAAE,YAAY,CACrB,YAAY,CAAE,KAAK,CACnB,qBAAqB,CAAE,MAAM,CAC7B,yBAAyB,CAAE,IAAI,cAAc,CAAC,CAC9C,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAC1C,CAEA,0CAAY,MAAM,CAClB,sBAAO,QAAQ,CAAG,qBAAO,CACvB,eAAe,CAAE,SACnB,CAEA,0CAAa,CACX,MAAM,CAAE,OACV,CAEA,qCAAQ,CACN,OAAO,CAAE,IAAI,CACb,WAAW,CAAE,MAAM,CACnB,MAAM,CAAE,MAAM,CAAC,CACjB,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qCAAQ,CACN,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IACZ,CACF,CAEA,qCAAQ,CACN,OAAO,CAAE,KAAK,CAAC,GAAG,CAAC,KAAK,CAAC,GAAG,CAC5B,MAAM,CAAE,CAAC,CACT,WAAW,CAAE,OAAO,CACpB,YAAY,CAAE,IAAI,CAClB,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAAC,CACzC,gBAAgB,CAAE,WAAW,CAC7B,gBAAgB,CAAE,eAAe,CACjC,mBAAmB,CAAE,GAAG,CAAC,KAAK,CAC9B,eAAe,CAAE,KAAK,CAAC,MAAM,CAC7B,iBAAiB,CAAE,SAAS,CAC5B,aAAa,CAAE,CAAC,CAChB,kBAAkB,CAAE,IAAI,CACxB,UAAU,CAAE,IAAI,CAChB,KAAK,CAAE,IACT"}`
};
const Filter = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  createEventDispatcher();
  const years = [];
  const decade = String((/* @__PURE__ */ new Date()).getFullYear()).replace(/\d$/, "0");
  for (let year = +decade; +year >= 1970; year -= 10) {
    years.push(String(year));
  }
  let { tags = [] } = $$props;
  let { tag = null } = $$props;
  let { period = null } = $$props;
  if ($$props.tags === void 0 && $$bindings.tags && tags !== void 0) $$bindings.tags(tags);
  if ($$props.tag === void 0 && $$bindings.tag && tag !== void 0) $$bindings.tag(tag);
  if ($$props.period === void 0 && $$bindings.period && period !== void 0) $$bindings.period(period);
  $$result.css.add(css$2);
  return `<form class="filter svelte-1z0vjb1" method="GET"><fieldset class="tags svelte-1z0vjb1"><span class="label svelte-1z0vjb1" data-svelte-h="svelte-u8achg">Visa:</span> <label class="u-inlineBlock"><input class="toggle svelte-1z0vjb1" type="radio" name="tag" value="" ${!tag ? "checked" : ""}> <span class="label interactive svelte-1z0vjb1" data-svelte-h="svelte-1nki461">Alla</span></label> ${each(tags, (_tag) => {
    return `<label class="u-inlineBlock"><input class="toggle svelte-1z0vjb1" type="radio" name="tag"${add_attribute("value", _tag, 0)} ${_tag === tag ? "checked" : ""}> <span class="label interactive svelte-1z0vjb1">${escape(_tag)}</span> </label>`;
  })}</fieldset> <label class="decade svelte-1z0vjb1"><span class="label svelte-1z0vjb1" data-svelte-h="svelte-1txmomi">Tidsperiod:</span> <select name="period" class="select svelte-1z0vjb1"><option value="" ${!years.includes(period) ? "selected" : ""}>Allt</option>${each(years, (year) => {
    return `<option${add_attribute("value", year, 0)} ${year === period ? "selected" : ""}>${escape(year)}-tal
        </option>`;
  })}</select></label> ${validate_component(Button, "Button").$$render(
    $$result,
    {
      type: "submit",
      class: "u-js-hiddenVisually u-nudgeMd"
    },
    {},
    {
      default: () => {
        return `Visa`;
      }
    }
  )} </form>`;
});
const css$1 = {
  code: ".tab.svelte-19l1u85{display:flex;flex:1;align-items:center;justify-content:center;padding:0 0.3em;height:3em;font-size:1em;text-align:center;font-weight:600;font-family:var(--heading-font-family);line-height:var(--heading-line-height);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing);background-color:#fff;border-radius:var(--border-radius)}@media(min-width: 600px){.tab.svelte-19l1u85{font-size:1.125em}}.selected.svelte-19l1u85{background-color:#000;color:#fff}",
  map: `{"version":3,"file":"Tab.svelte","sources":["Tab.svelte"],"sourcesContent":["<script>\\n  import { getContext } from 'svelte'\\n\\n  import { TABLIST } from './Tablist.svelte'\\n\\n  export let label\\n  export let key\\n  export let href\\n\\n  const state = getContext(TABLIST)\\n\\n  $: selected = $state === key\\n<\/script>\\n\\n{#if href}\\n  <a\\n    {...$$restProps}\\n    {href}\\n    on:click\\n    role=\\"tab\\"\\n    class=\\"tab\\"\\n    class:selected\\n    data-sveltekit-noscroll>\\n    {label}\\n  </a>\\n{:else}\\n  <button {...$$restProps} role=\\"tab\\" class=\\"tab\\" class:selected on:click>\\n    {label}\\n  </button>\\n{/if}\\n\\n<style>\\n  .tab {\\n    display: flex;\\n    flex: 1;\\n    align-items: center;\\n    justify-content: center;\\n    padding: 0 0.3em;\\n    height: 3em;\\n    font-size: 1em;\\n    text-align: center;\\n    font-weight: 600;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n    background-color: #fff;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  @media (min-width: 600px) {\\n    .tab {\\n      font-size: 1.125em;\\n    }\\n  }\\n\\n  .selected {\\n    background-color: #000;\\n    color: #fff;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAgCE,mBAAK,CACH,OAAO,CAAE,IAAI,CACb,IAAI,CAAE,CAAC,CACP,WAAW,CAAE,MAAM,CACnB,eAAe,CAAE,MAAM,CACvB,OAAO,CAAE,CAAC,CAAC,KAAK,CAChB,MAAM,CAAE,GAAG,CACX,SAAS,CAAE,GAAG,CACd,UAAU,CAAE,MAAM,CAClB,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAAC,CACzC,gBAAgB,CAAE,IAAI,CACtB,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,mBAAK,CACH,SAAS,CAAE,OACb,CACF,CAEA,wBAAU,CACR,gBAAgB,CAAE,IAAI,CACtB,KAAK,CAAE,IACT"}`
};
const Tab = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let selected;
  let $$restProps = compute_rest_props($$props, ["label", "key", "href"]);
  let $state, $$unsubscribe_state;
  let { label } = $$props;
  let { key } = $$props;
  let { href } = $$props;
  const state = getContext(TABLIST);
  $$unsubscribe_state = subscribe(state, (value) => $state = value);
  if ($$props.label === void 0 && $$bindings.label && label !== void 0) $$bindings.label(label);
  if ($$props.key === void 0 && $$bindings.key && key !== void 0) $$bindings.key(key);
  if ($$props.href === void 0 && $$bindings.href && href !== void 0) $$bindings.href(href);
  $$result.css.add(css$1);
  selected = $state === key;
  $$unsubscribe_state();
  return `${href ? `<a${spread(
    [
      escape_object($$restProps),
      { href: escape_attribute_value(href) },
      { role: "tab" },
      { class: "tab" },
      { "data-sveltekit-noscroll": true }
    ],
    {
      classes: (selected ? "selected" : "") + " svelte-19l1u85"
    }
  )}>${escape(label)}</a>` : `<button${spread([escape_object($$restProps), { role: "tab" }, { class: "tab" }], {
    classes: (selected ? "selected" : "") + " svelte-19l1u85"
  })}>${escape(label)}</button>`}`;
});
const css = {
  code: ".disabled.svelte-eau462{pointer-events:none;opacity:0.6}.rows.svelte-eau462{margin-top:var(--space-lg)}.row.svelte-eau462:not(:first-child){padding-top:var(--space-lg);border-top:var(--border-width) solid;margin-top:var(--space-lg)}",
  map: `{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script>\\n  import { afterNavigate } from '$app/navigation'\\n  import { page, navigating } from '$app/stores'\\n  import { asText } from '@prismicio/client'\\n  import { goto } from '$app/navigation'\\n  import { onMount } from 'svelte'\\n\\n  import Pagination from '$lib/Pagination.svelte'\\n  import { hexToRgb } from '$lib/utils/colors.js'\\n  import { track } from '$lib/utils/track.js'\\n  import RichText from '$lib/RichText.svelte'\\n  import { resolve } from '$lib/prismic.js'\\n  import Tablist from '$lib/Tablist.svelte'\\n  import Filter from '$lib/Filter.svelte'\\n  import Intro from '$lib/Intro.svelte'\\n  import Event from '$lib/Event.svelte'\\n  import Html from '$lib/Html.svelte'\\n  import Tab from '$lib/Tab.svelte'\\n\\n  export let data\\n\\n  /** @type {'aktuellt'|'kalendarium'|'arkiv'}*/\\n  export let tab = 'aktuellt'\\n\\n  /** @type {string?} */\\n  export let tag = null\\n\\n  /** @type {string?} */\\n  export let period = null\\n\\n  let root\\n  let hasMounted = false\\n\\n  afterNavigate(function () {\\n    // Prevent scrolling on initial load\\n    if (hasMounted) {\\n      root.scrollIntoView({ behavior: 'smooth', block: 'start' })\\n    }\\n    hasMounted = true\\n  })\\n\\n  onMount(function () {\\n    if (tab !== 'aktuellt') return\\n    track('view_item_list', {\\n      item_list_name: 'Aktuellt',\\n      items: data.events.map(eventAsItem)\\n    })\\n  })\\n\\n  function eventAsItem(event) {\\n    return {\\n      item_id: event.id,\\n      item_name: asText(event.data.title),\\n      item_category: 'Produktion'\\n    }\\n  }\\n\\n  function onselect(event) {\\n    const { detail } = event\\n\\n    tag = detail.tag\\n    period = detail.period\\n\\n    const url = new URL($page.url)\\n    for (const [key, value] of Object.entries(detail)) {\\n      url.searchParams.set(key, value)\\n    }\\n    goto(url, { noScroll: true })\\n  }\\n\\n  function onselectevent(event) {\\n    track('select_item', {\\n      item_list_name: 'Aktuellt',\\n      items: [eventAsItem(event)]\\n    })\\n  }\\n\\n  function getButtons(event) {\\n    /** @type {{ [key: string]: any, text: string }[]}*/\\n    const buttons = [\\n      {\\n        text: 'Läs mer',\\n        href: resolve(event),\\n        primary: true,\\n        cover: true,\\n        onclick() {\\n          onselectevent(event)\\n        }\\n      }\\n    ]\\n\\n    if (resolve(event.data.buy_link)) {\\n      buttons.push({\\n        text: 'Boka biljett',\\n        secondary: true,\\n        icon: 'arrow',\\n        href: resolve(event.data.buy_link),\\n        target: '_blank',\\n        rel: 'noopener noreferrer',\\n        onclick() {\\n          onselectevent(event)\\n        }\\n      })\\n    }\\n\\n    return buttons\\n  }\\n\\n  function onpaginate(event) {\\n    goto(event.target.href, { replaceState: true, noScroll: true })\\n    event.preventDefault()\\n  }\\n\\n  const ontabclick = (key) => (event) => {\\n    tab = key\\n    goto(event.currentTarget.href, { replaceState: true, noScroll: true })\\n    event.preventDefault()\\n  }\\n<\/script>\\n\\n<div class=\\"u-container\\" bind:this={root}>\\n  <header>\\n    <Intro title={asText(data.page.data.title)} />\\n  </header>\\n\\n  <nav class=\\"u-spaceMd\\">\\n    <Tablist selected={tab}>\\n      <Tab\\n        label=\\"Aktuellt\\"\\n        key=\\"aktuellt\\"\\n        href=\\"/scen\\"\\n        on:click={ontabclick('aktuellt')} />\\n      <Tab\\n        label=\\"Kalendarium\\"\\n        key=\\"kalendarium\\"\\n        href=\\"/scen/kalendarium\\"\\n        on:click={ontabclick('kalendarium')} />\\n      <Tab\\n        label=\\"Arkiv\\"\\n        key=\\"arkiv\\"\\n        href=\\"/scen/arkiv\\"\\n        on:click={ontabclick('arkiv')} />\\n    </Tablist>\\n\\n    {#if (tab === 'arkiv' && !$navigating) || $navigating?.to?.route.id === '/scen/arkiv'}\\n      <div class:disabled={$navigating}>\\n        <Filter\\n          {tag}\\n          {period}\\n          on:select={onselect}\\n          tags={data.page.data.filters\\n            .map((item) => item.tag)\\n            .filter(Boolean)} />\\n      </div>\\n    {/if}\\n  </nav>\\n\\n  {#if $navigating && $navigating?.from?.route.id !== $navigating?.to?.route.id}\\n    <Html class=\\"u-spaceMd u-textCenter u-sizeFull\\">\\n      <p class=\\"u-sizeFull\\">Hämtar föreställningar</p>\\n    </Html>\\n  {:else if !data.events.length}\\n    <Html class=\\"u-spaceMd u-textCenter u-sizeFull\\">\\n      <p class=\\"u-sizeFull\\">Kunde inte hitta något här</p>\\n    </Html>\\n  {:else if tab === 'aktuellt'}\\n    {@const events = data.page.data.current_events?.length\\n      ? data.page.data.current_events.map(({ event }) =>\\n          data.events.find((doc) => event.id === doc.id)\\n        )\\n      : data.events}\\n    <ol class=\\"rows\\">\\n      {#each events as event, index (event?.id)}\\n        {#if event}\\n          <li\\n            class=\\"row u-slideUp\\"\\n            style:--delay=\\"{index * 150}ms\\"\\n            style:--theme-color={event.data.theme\\n              ? hexToRgb(event.data.theme)\\n              : null}>\\n            <Event\\n              teaser\\n              image={event.data.poster}\\n              buttons={getButtons(event)}\\n              label={[event.data.category, event.data.shortname]\\n                .filter(Boolean)\\n                .join(' – ')}>\\n              <h1>{asText(event.data.title)}</h1>\\n              <RichText content={event.data.description} />\\n            </Event>\\n          </li>\\n        {/if}\\n      {/each}\\n    </ol>\\n  {:else}\\n    <slot>\\n      <Html class=\\"u-spaceMd u-textCenter u-sizeFull\\">\\n        <p class=\\"u-sizeFull\\">Kunde inte hitta något här</p>\\n      </Html>\\n    </slot>\\n  {/if}\\n  {#if data.total > 1 && (!$navigating || $navigating?.from?.route.id === $navigating?.to?.route.id)}\\n    <div class=\\"u-spaceMd\\">\\n      <Pagination index={data.index} total={data.total} on:click={onpaginate} />\\n    </div>\\n  {/if}\\n</div>\\n\\n<style>\\n  .disabled {\\n    pointer-events: none;\\n    opacity: 0.6;\\n  }\\n\\n  .rows {\\n    margin-top: var(--space-lg);\\n  }\\n\\n  .row:not(:first-child) {\\n    padding-top: var(--space-lg);\\n    border-top: var(--border-width) solid;\\n    margin-top: var(--space-lg);\\n  }\\n</style>\\n"],"names":[],"mappings":"AAiNE,uBAAU,CACR,cAAc,CAAE,IAAI,CACpB,OAAO,CAAE,GACX,CAEA,mBAAM,CACJ,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,kBAAI,KAAK,YAAY,CAAE,CACrB,WAAW,CAAE,IAAI,UAAU,CAAC,CAC5B,UAAU,CAAE,IAAI,cAAc,CAAC,CAAC,KAAK,CACrC,UAAU,CAAE,IAAI,UAAU,CAC5B"}`
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $$unsubscribe_page;
  let $navigating, $$unsubscribe_navigating;
  $$unsubscribe_page = subscribe(page, (value) => value);
  $$unsubscribe_navigating = subscribe(navigating, (value) => $navigating = value);
  let { data } = $$props;
  let { tab = "aktuellt" } = $$props;
  let { tag = null } = $$props;
  let { period = null } = $$props;
  let root;
  function eventAsItem(event) {
    return {
      item_id: event.id,
      item_name: asText(event.data.title),
      item_category: "Produktion"
    };
  }
  function onselectevent(event) {
    track("select_item", {
      item_list_name: "Aktuellt",
      items: [eventAsItem(event)]
    });
  }
  function getButtons(event) {
    const buttons = [
      {
        text: "Läs mer",
        href: resolve(event),
        primary: true,
        cover: true,
        onclick() {
          onselectevent(event);
        }
      }
    ];
    if (resolve(event.data.buy_link)) {
      buttons.push({
        text: "Boka biljett",
        secondary: true,
        icon: "arrow",
        href: resolve(event.data.buy_link),
        target: "_blank",
        rel: "noopener noreferrer",
        onclick() {
          onselectevent(event);
        }
      });
    }
    return buttons;
  }
  if ($$props.data === void 0 && $$bindings.data && data !== void 0) $$bindings.data(data);
  if ($$props.tab === void 0 && $$bindings.tab && tab !== void 0) $$bindings.tab(tab);
  if ($$props.tag === void 0 && $$bindings.tag && tag !== void 0) $$bindings.tag(tag);
  if ($$props.period === void 0 && $$bindings.period && period !== void 0) $$bindings.period(period);
  $$result.css.add(css);
  $$unsubscribe_page();
  $$unsubscribe_navigating();
  return `<div class="u-container"${add_attribute("this", root, 0)}><header>${validate_component(Intro, "Intro").$$render($$result, { title: asText(data.page.data.title) }, {}, {})}</header> <nav class="u-spaceMd">${validate_component(Tablist, "Tablist").$$render($$result, { selected: tab }, {}, {
    default: () => {
      return `${validate_component(Tab, "Tab").$$render(
        $$result,
        {
          label: "Aktuellt",
          key: "aktuellt",
          href: "/scen"
        },
        {},
        {}
      )} ${validate_component(Tab, "Tab").$$render(
        $$result,
        {
          label: "Kalendarium",
          key: "kalendarium",
          href: "/scen/kalendarium"
        },
        {},
        {}
      )} ${validate_component(Tab, "Tab").$$render(
        $$result,
        {
          label: "Arkiv",
          key: "arkiv",
          href: "/scen/arkiv"
        },
        {},
        {}
      )}`;
    }
  })} ${tab === "arkiv" && !$navigating || $navigating?.to?.route.id === "/scen/arkiv" ? `<div class="${["svelte-eau462", $navigating ? "disabled" : ""].join(" ").trim()}">${validate_component(Filter, "Filter").$$render(
    $$result,
    {
      tag,
      period,
      tags: data.page.data.filters.map((item) => item.tag).filter(Boolean)
    },
    {},
    {}
  )}</div>` : ``}</nav> ${$navigating && $navigating?.from?.route.id !== $navigating?.to?.route.id ? `${validate_component(Html, "Html").$$render(
    $$result,
    {
      class: "u-spaceMd u-textCenter u-sizeFull"
    },
    {},
    {
      default: () => {
        return `<p class="u-sizeFull" data-svelte-h="svelte-1yqxhwy">Hämtar föreställningar</p>`;
      }
    }
  )}` : `${!data.events.length ? `${validate_component(Html, "Html").$$render(
    $$result,
    {
      class: "u-spaceMd u-textCenter u-sizeFull"
    },
    {},
    {
      default: () => {
        return `<p class="u-sizeFull" data-svelte-h="svelte-1n38qcx">Kunde inte hitta något här</p>`;
      }
    }
  )}` : `${tab === "aktuellt" ? (() => {
    let events = data.page.data.current_events?.length ? data.page.data.current_events.map(({ event }) => data.events.find((doc) => event.id === doc.id)) : data.events;
    return ` <ol class="rows svelte-eau462">${each(events, (event, index) => {
      return `${event ? `<li class="row u-slideUp svelte-eau462"${add_styles({
        "--delay": `${index * 150}ms`,
        "--theme-color": event.data.theme ? hexToRgb(event.data.theme) : null
      })}>${validate_component(Event, "Event").$$render(
        $$result,
        {
          teaser: true,
          image: event.data.poster,
          buttons: getButtons(event),
          label: [event.data.category, event.data.shortname].filter(Boolean).join(" – ")
        },
        {},
        {
          default: () => {
            return `<h1>${escape(asText(event.data.title))}</h1> ${validate_component(RichText, "RichText").$$render($$result, { content: event.data.description }, {}, {})} `;
          }
        }
      )} </li>` : ``}`;
    })}</ol>`;
  })() : `${slots.default ? slots.default({}) : ` ${validate_component(Html, "Html").$$render(
    $$result,
    {
      class: "u-spaceMd u-textCenter u-sizeFull"
    },
    {},
    {
      default: () => {
        return `<p class="u-sizeFull" data-svelte-h="svelte-1n38qcx">Kunde inte hitta något här</p>`;
      }
    }
  )} `}`}`}`} ${data.total > 1 && (!$navigating || $navigating?.from?.route.id === $navigating?.to?.route.id) ? `<div class="u-spaceMd">${validate_component(Pagination, "Pagination").$$render($$result, { index: data.index, total: data.total }, {}, {})}</div>` : ``} </div>`;
});
export {
  Page as default
};
