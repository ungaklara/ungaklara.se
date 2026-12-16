import { c as create_ssr_component, e as each, d as escape, p as null_to_empty, q as compute_rest_props, g as spread, h as escape_attribute_value, i as escape_object, f as add_styles, b as add_attribute, v as validate_component, s as subscribe } from "../../../../chunks/ssr.js";
import { asText, asImageWidthSrcSet } from "@prismicio/client";
import { parseJSON } from "date-fns";
import { H as Html, p as page } from "../../../../chunks/Html.js";
import { E as Embed, B as Blockquote } from "../../../../chunks/Embed.js";
import { B as Button, R as RichText } from "../../../../chunks/Framed.js";
import { G as Grid, a as GridCell, C as Card } from "../../../../chunks/Card.js";
import { t as track, E as Event } from "../../../../chunks/Event.js";
import { r as resolve } from "../../../../chunks/prismic.js";
import { S as Symbol$1 } from "../../../../chunks/colors.js";
import { I as Intro } from "../../../../chunks/Intro.js";
import { asImageSrc } from "@prismicio/helpers";
const css$6 = {
  code: ".facts-box.svelte-14y1il8{padding:2.5rem 2rem 2.5rem 5.5rem;position:relative;min-height:13.5rem;background-color:rgb(var(--theme-color));font-family:var(--heading-font-family);line-height:var(--heading-line-height);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing);color:rgb(var(--theme-color-is-dark, 0, 0, 0));border-radius:var(--border-radius)}@media(min-width: 600px){.facts-box.svelte-14y1il8{padding:2rem 2rem 2rem 7.5rem}}@media(min-width: 1000px){.facts-box.svelte-14y1il8{padding:2.5rem 2rem 2.5rem 2rem;min-height:0}}.heading.svelte-14y1il8{display:inline-block;font-size:3rem;position:absolute;left:1rem;top:2.5rem;transform-origin:100% 0;transform:translateX(-100%) rotate(-90deg);user-select:none}@media(min-width: 600px){.heading.svelte-14y1il8{left:2rem;top:3rem}}@media(min-width: 1000px){.heading.svelte-14y1il8{font-size:0;position:absolute;opacity:0}}.list.svelte-14y1il8{display:flex;flex-wrap:wrap;align-items:flex-start;padding:0;margin:0;font-size:1.125rem}@media(min-width: 1000px){.list.svelte-14y1il8{text-align:center}}.cell.svelte-14y1il8{flex:1 1 100%;width:100%;padding:1rem}@media(max-width: 599px){.cell.svelte-14y1il8:first-child{padding-top:0}.cell.svelte-14y1il8:last-child{padding-bottom:0}}.value.svelte-14y1il8{padding:0;margin:0.35em 0 0;font-family:var(--document-font-family);letter-spacing:auto;word-spacing:auto;text-wrap:balance}",
  map: '{"version":3,"file":"FactsBox.svelte","sources":["FactsBox.svelte"],"sourcesContent":["<script>\\n  export let items = []\\n  $: count = items.length\\n<\/script>\\n\\n{#if items?.length}\\n  <section class=\\"facts-box\\">\\n    <h2 class=\\"heading\\">Fakta</h2>\\n    <dl class=\\"list\\">\\n      {#each items as item, index}\\n        {@const cols = count >= 6 ? 3 : count <= 4 ? count : index < 4 ? 3 : 2}\\n        {@const mdCols = Math.max(2, Math.floor(cols / 2))}\\n        {#if item.text}\\n          <div class={`cell u-md-size1of${mdCols} u-lg-size1of${cols}`}>\\n            <dt class=\\"u-textLabel\\">{item.label}</dt>\\n            <dd class=\\"value\\">{item.text}</dd>\\n          </div>\\n        {/if}\\n      {/each}\\n    </dl>\\n  </section>\\n{/if}\\n\\n<style>\\n  .facts-box {\\n    padding: 2.5rem 2rem 2.5rem 5.5rem;\\n    position: relative;\\n    min-height: 13.5rem;\\n    background-color: rgb(var(--theme-color));\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n    color: rgb(var(--theme-color-is-dark, 0, 0, 0));\\n    border-radius: var(--border-radius);\\n  }\\n\\n  @media (min-width: 600px) {\\n    .facts-box {\\n      padding: 2rem 2rem 2rem 7.5rem;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .facts-box {\\n      padding: 2.5rem 2rem 2.5rem 2rem;\\n      min-height: 0;\\n    }\\n  }\\n\\n  .heading {\\n    display: inline-block;\\n    font-size: 3rem;\\n    position: absolute;\\n    left: 1rem;\\n    top: 2.5rem;\\n    transform-origin: 100% 0;\\n    transform: translateX(-100%) rotate(-90deg);\\n    user-select: none;\\n  }\\n\\n  @media (min-width: 600px) {\\n    .heading {\\n      left: 2rem;\\n      top: 3rem;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .heading {\\n      font-size: 0;\\n      position: absolute;\\n      opacity: 0;\\n    }\\n  }\\n\\n  .list {\\n    display: flex;\\n    flex-wrap: wrap;\\n    align-items: flex-start;\\n    padding: 0;\\n    margin: 0;\\n    font-size: 1.125rem;\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .list {\\n      text-align: center;\\n    }\\n  }\\n\\n  .cell {\\n    flex: 1 1 100%;\\n    width: 100%;\\n    padding: 1rem;\\n  }\\n\\n  @media (max-width: 599px) {\\n    .cell:first-child {\\n      padding-top: 0;\\n    }\\n\\n    .cell:last-child {\\n      padding-bottom: 0;\\n    }\\n  }\\n\\n  .value {\\n    padding: 0;\\n    margin: 0.35em 0 0;\\n    font-family: var(--document-font-family);\\n    letter-spacing: auto;\\n    word-spacing: auto;\\n    text-wrap: balance;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAwBE,yBAAW,CACT,OAAO,CAAE,MAAM,CAAC,IAAI,CAAC,MAAM,CAAC,MAAM,CAClC,QAAQ,CAAE,QAAQ,CAClB,UAAU,CAAE,OAAO,CACnB,gBAAgB,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CACzC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAAC,CACzC,KAAK,CAAE,IAAI,IAAI,qBAAqB,CAAC,QAAQ,CAAC,CAAC,CAC/C,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,yBAAW,CACT,OAAO,CAAE,IAAI,CAAC,IAAI,CAAC,IAAI,CAAC,MAC1B,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,yBAAW,CACT,OAAO,CAAE,MAAM,CAAC,IAAI,CAAC,MAAM,CAAC,IAAI,CAChC,UAAU,CAAE,CACd,CACF,CAEA,uBAAS,CACP,OAAO,CAAE,YAAY,CACrB,SAAS,CAAE,IAAI,CACf,QAAQ,CAAE,QAAQ,CAClB,IAAI,CAAE,IAAI,CACV,GAAG,CAAE,MAAM,CACX,gBAAgB,CAAE,IAAI,CAAC,CAAC,CACxB,SAAS,CAAE,WAAW,KAAK,CAAC,CAAC,OAAO,MAAM,CAAC,CAC3C,WAAW,CAAE,IACf,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,uBAAS,CACP,IAAI,CAAE,IAAI,CACV,GAAG,CAAE,IACP,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,uBAAS,CACP,SAAS,CAAE,CAAC,CACZ,QAAQ,CAAE,QAAQ,CAClB,OAAO,CAAE,CACX,CACF,CAEA,oBAAM,CACJ,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,WAAW,CAAE,UAAU,CACvB,OAAO,CAAE,CAAC,CACV,MAAM,CAAE,CAAC,CACT,SAAS,CAAE,QACb,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,oBAAM,CACJ,UAAU,CAAE,MACd,CACF,CAEA,oBAAM,CACJ,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,CACd,KAAK,CAAE,IAAI,CACX,OAAO,CAAE,IACX,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,oBAAK,YAAa,CAChB,WAAW,CAAE,CACf,CAEA,oBAAK,WAAY,CACf,cAAc,CAAE,CAClB,CACF,CAEA,qBAAO,CACL,OAAO,CAAE,CAAC,CACV,MAAM,CAAE,MAAM,CAAC,CAAC,CAAC,CAAC,CAClB,WAAW,CAAE,IAAI,sBAAsB,CAAC,CACxC,cAAc,CAAE,IAAI,CACpB,YAAY,CAAE,IAAI,CAClB,SAAS,CAAE,OACb"}'
};
const FactsBox = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let count;
  let { items = [] } = $$props;
  if ($$props.items === void 0 && $$bindings.items && items !== void 0) $$bindings.items(items);
  $$result.css.add(css$6);
  count = items.length;
  return `${items?.length ? `<section class="facts-box svelte-14y1il8"><h2 class="heading svelte-14y1il8" data-svelte-h="svelte-u0xb04">Fakta</h2> <dl class="list svelte-14y1il8">${each(items, (item, index) => {
    let cols = count >= 6 ? 3 : count <= 4 ? count : index < 4 ? 3 : 2, mdCols = Math.max(2, Math.floor(cols / 2));
    return `  ${item.text ? `<div class="${escape(null_to_empty(`cell u-md-size1of${mdCols} u-lg-size1of${cols}`), true) + " svelte-14y1il8"}"><dt class="u-textLabel">${escape(item.label)}</dt> <dd class="value svelte-14y1il8">${escape(item.text)}</dd> </div>` : ``}`;
  })}</dl></section>` : ``}`;
});
const css$5 = {
  code: ".show-more.svelte-34cm7g.svelte-34cm7g{text-align:center;margin:3rem 0 0;user-select:none}.link.svelte-34cm7g.svelte-34cm7g{display:inline-block;padding:1rem 1rem 2rem;margin:1rem 0 -1rem;font-size:1.125rem;letter-spacing:0;background-image:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%227%22%3E%3Cpath%20fill%3D%22%23000%22%20fill-rule%3D%22evenodd%22%20d%3D%22M5%206.5a1%201%200%200%201-.71-.29l-4-4A1.004%201.004%200%201%201%201.71.79L5%204.1%208.3.92a1%201%200%201%201%201.38%201.44l-4%203.86A1%201%200%200%201%205%206.5Z%22%2F%3E%3C%2Fsvg%3E');background-position:center 3rem;background-size:0.625rem auto;background-repeat:no-repeat}.text.svelte-34cm7g.svelte-34cm7g{padding:2px 4px 3px;margin:-2px -4px -3px;border-radius:var(--border-radius)}.link.svelte-34cm7g:hover .text.svelte-34cm7g{background:#000;color:#fff;mix-blend-mode:darken}",
  map: `{"version":3,"file":"ShowMore.svelte","sources":["ShowMore.svelte"],"sourcesContent":["<script>\\n  export let href\\n<\/script>\\n\\n<div class=\\"show-more\\">\\n  {#if href}\\n    <a class=\\"link u-textLabel\\" {href} {...$$restProps} on:click>\\n      <span class=\\"text\\"><slot>Visa mer</slot></span>\\n    </a>\\n  {:else}\\n    <button class=\\"link u-textLabel\\" {...$$restProps} on:click>\\n      <span class=\\"text\\"><slot>Visa mer</slot></span>\\n    </button>\\n  {/if}\\n</div>\\n\\n<style>\\n  .show-more {\\n    text-align: center;\\n    margin: 3rem 0 0;\\n    user-select: none;\\n  }\\n\\n  .link {\\n    display: inline-block;\\n    padding: 1rem 1rem 2rem;\\n    margin: 1rem 0 -1rem;\\n    font-size: 1.125rem;\\n    letter-spacing: 0;\\n    background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%227%22%3E%3Cpath%20fill%3D%22%23000%22%20fill-rule%3D%22evenodd%22%20d%3D%22M5%206.5a1%201%200%200%201-.71-.29l-4-4A1.004%201.004%200%201%201%201.71.79L5%204.1%208.3.92a1%201%200%201%201%201.38%201.44l-4%203.86A1%201%200%200%201%205%206.5Z%22%2F%3E%3C%2Fsvg%3E');\\n    background-position: center 3rem;\\n    background-size: 0.625rem auto;\\n    background-repeat: no-repeat;\\n  }\\n\\n  .text {\\n    padding: 2px 4px 3px;\\n    margin: -2px -4px -3px;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .link:hover .text {\\n    background: #000;\\n    color: #fff;\\n    mix-blend-mode: darken;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAiBE,sCAAW,CACT,UAAU,CAAE,MAAM,CAClB,MAAM,CAAE,IAAI,CAAC,CAAC,CAAC,CAAC,CAChB,WAAW,CAAE,IACf,CAEA,iCAAM,CACJ,OAAO,CAAE,YAAY,CACrB,OAAO,CAAE,IAAI,CAAC,IAAI,CAAC,IAAI,CACvB,MAAM,CAAE,IAAI,CAAC,CAAC,CAAC,KAAK,CACpB,SAAS,CAAE,QAAQ,CACnB,cAAc,CAAE,CAAC,CACjB,gBAAgB,CAAE,yXAAyX,CAC3Y,mBAAmB,CAAE,MAAM,CAAC,IAAI,CAChC,eAAe,CAAE,QAAQ,CAAC,IAAI,CAC9B,iBAAiB,CAAE,SACrB,CAEA,iCAAM,CACJ,OAAO,CAAE,GAAG,CAAC,GAAG,CAAC,GAAG,CACpB,MAAM,CAAE,IAAI,CAAC,IAAI,CAAC,IAAI,CACtB,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,mBAAK,MAAM,CAAC,mBAAM,CAChB,UAAU,CAAE,IAAI,CAChB,KAAK,CAAE,IAAI,CACX,cAAc,CAAE,MAClB"}`
};
const ShowMore = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $$restProps = compute_rest_props($$props, ["href"]);
  let { href } = $$props;
  if ($$props.href === void 0 && $$bindings.href && href !== void 0) $$bindings.href(href);
  $$result.css.add(css$5);
  return `<div class="show-more svelte-34cm7g">${href ? `<a${spread(
    [
      { class: "link u-textLabel" },
      { href: escape_attribute_value(href) },
      escape_object($$restProps)
    ],
    { classes: "svelte-34cm7g" }
  )}><span class="text svelte-34cm7g">${slots.default ? slots.default({}) : `Visa mer`}</span></a>` : `<button${spread([{ class: "link u-textLabel" }, escape_object($$restProps)], { classes: "svelte-34cm7g" })}><span class="text svelte-34cm7g">${slots.default ? slots.default({}) : `Visa mer`}</span></button>`} </div>`;
});
const css$4 = {
  code: ":root{--offset:0}.hashtag.svelte-1kakfmz{display:inline-block;position:absolute;right:0;top:0;z-index:1;transform-origin:center;transform:translate(50%, -50%) rotate(calc(360deg * var(--offset)))}@media(max-width: 599px){.hashtag.svelte-1kakfmz{transform:scale(0.7) translate(50%, -50%)\n        rotate(calc(360deg * var(--offset)))}}.image.svelte-1kakfmz{transform-origin:center;animation:svelte-1kakfmz-image--rotate 40s infinite linear}@keyframes svelte-1kakfmz-image--rotate{to{transform:rotate(360deg)}}.text.svelte-1kakfmz{font-size:2rem;font-family:var(--heading-font-family);line-height:var(--heading-line-height);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing);font-weight:600}",
  map: `{"version":3,"file":"Hashtag.svelte","sources":["Hashtag.svelte"],"sourcesContent":["<script>\\n  import { onMount } from 'svelte'\\n\\n  export let text = null\\n\\n  const id = Math.random().toString(36).substring(2)\\n\\n  let offset = 0\\n  let modifier = 0\\n  let height = null\\n  let inview = false\\n  let element = null\\n\\n  onMount(function () {\\n    onresize()\\n    onscroll()\\n  })\\n\\n  function onscroll() {\\n    const { scrollY } = window\\n    const { clientHeight } = document.documentElement\\n    if (scrollY > offset + height) {\\n      if (inview) modifier = 1\\n      return\\n    }\\n    if (scrollY + clientHeight < offset) {\\n      if (inview) modifier = 0\\n      return\\n    }\\n    const ratio = 1 - (offset + height - scrollY) / (clientHeight + height)\\n    modifier = +ratio.toFixed(3)\\n    inview = true\\n  }\\n\\n  function onresize() {\\n    height = element.offsetHeight\\n    offset = element.offsetTop\\n    var parent = element\\n    while ((parent = parent.offsetParent)) offset += parent.offsetTop\\n    onscroll()\\n  }\\n<\/script>\\n\\n<svelte:window on:scroll={onscroll} on:resize={onresize} />\\n\\n<div class=\\"hashtag\\" style:--offset={modifier} bind:this={element}>\\n  <svg class=\\"image\\" width=\\"250\\" height=\\"250\\" viewBox=\\"0 0 250 250\\">\\n    <g fill=\\"none\\" fill-rule=\\"nonzero\\">\\n      <path\\n        id=\\"path-{id}\\"\\n        d=\\"M125.5 216a90.5 90.5 0 1 1 0-181 90.5 90.5 0 0 1 0 181zm0-1a89.5 89.5 0 1 0 0-179 89.5 89.5 0 0 0 0 179z\\" />\\n    </g>\\n    <text width=\\"250\\" height=\\"250\\" class=\\"text\\">\\n      <textPath alignment-baseline=\\"top\\" xlink:href=\\"#path-{id}\\">\\n        #{text}\\n      </textPath>\\n    </text>\\n  </svg>\\n</div>\\n\\n<style>\\n  :root {\\n    --offset: 0;\\n  }\\n\\n  .hashtag {\\n    display: inline-block;\\n    position: absolute;\\n    right: 0;\\n    top: 0;\\n    z-index: 1;\\n    transform-origin: center;\\n    transform: translate(50%, -50%) rotate(calc(360deg * var(--offset)));\\n  }\\n\\n  @media (max-width: 599px) {\\n    .hashtag {\\n      transform: scale(0.7) translate(50%, -50%)\\n        rotate(calc(360deg * var(--offset)));\\n    }\\n  }\\n\\n  .image {\\n    transform-origin: center;\\n    animation: image--rotate 40s infinite linear;\\n  }\\n\\n  @keyframes image--rotate {\\n    to {\\n      transform: rotate(360deg);\\n    }\\n  }\\n\\n  .text {\\n    font-size: 2rem;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n    font-weight: 600;\\n  }\\n</style>\\n"],"names":[],"mappings":"AA6DE,KAAM,CACJ,QAAQ,CAAE,CACZ,CAEA,uBAAS,CACP,OAAO,CAAE,YAAY,CACrB,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,CAAC,CACR,GAAG,CAAE,CAAC,CACN,OAAO,CAAE,CAAC,CACV,gBAAgB,CAAE,MAAM,CACxB,SAAS,CAAE,UAAU,GAAG,CAAC,CAAC,IAAI,CAAC,CAAC,OAAO,KAAK,MAAM,CAAC,CAAC,CAAC,IAAI,QAAQ,CAAC,CAAC,CACrE,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,uBAAS,CACP,SAAS,CAAE,MAAM,GAAG,CAAC,CAAC,UAAU,GAAG,CAAC,CAAC,IAAI,CAAC;AAChD,QAAQ,OAAO,KAAK,MAAM,CAAC,CAAC,CAAC,IAAI,QAAQ,CAAC,CAAC,CACvC,CACF,CAEA,qBAAO,CACL,gBAAgB,CAAE,MAAM,CACxB,SAAS,CAAE,4BAAa,CAAC,GAAG,CAAC,QAAQ,CAAC,MACxC,CAEA,WAAW,4BAAc,CACvB,EAAG,CACD,SAAS,CAAE,OAAO,MAAM,CAC1B,CACF,CAEA,oBAAM,CACJ,SAAS,CAAE,IAAI,CACf,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAAC,CACzC,WAAW,CAAE,GACf"}`
};
const Hashtag = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { text = null } = $$props;
  const id = Math.random().toString(36).substring(2);
  let modifier = 0;
  let element = null;
  if ($$props.text === void 0 && $$bindings.text && text !== void 0) $$bindings.text(text);
  $$result.css.add(css$4);
  return ` <div class="hashtag svelte-1kakfmz"${add_styles({ "--offset": modifier })}${add_attribute("this", element, 0)}><svg class="image svelte-1kakfmz" width="250" height="250" viewBox="0 0 250 250"><g fill="none" fill-rule="nonzero"><path id="${"path-" + escape(id, true)}" d="M125.5 216a90.5 90.5 0 1 1 0-181 90.5 90.5 0 0 1 0 181zm0-1a89.5 89.5 0 1 0 0-179 89.5 89.5 0 0 0 0 179z"></path></g><text width="250" height="250" class="text svelte-1kakfmz"><textPath alignment-baseline="top" xlink:href="${"#path-" + escape(id, true)}">#${escape(text)}</textPath></text></svg> </div>`;
});
const css$3 = {
  code: ".spotify.svelte-18qlv77{position:relative;background-color:rgb(var(--theme-color));border-radius:var(--border-radius);overflow:hidden}",
  map: '{"version":3,"file":"Spotify.svelte","sources":["Spotify.svelte"],"sourcesContent":["<script context=\\"module\\">\\n  export const SPOTIFY_URI = /(\\\\w+)(?:\\\\/|:)(\\\\w+)(?:$|\\\\?|\\")/\\n<\/script>\\n\\n<script>\\n  import Html from \'$lib/Html.svelte\'\\n  export let url\\n\\n  $: parts = url.match(SPOTIFY_URI)\\n<\/script>\\n\\n{#if parts}\\n  <div class=\\"spotify u-paddedBox\\">\\n    <Html fat size=\\"large\\">\\n      <slot />\\n      <iframe\\n        title=\\"Spotify\\"\\n        src={`https://open.spotify.com/embed/${parts[1]}/${parts[2]}`}\\n        width=\\"300\\"\\n        height=\\"80\\"\\n        frameborder=\\"0\\"\\n        allowtransparency\\n        allow=\\"encrypted-media\\" />\\n    </Html>\\n  </div>\\n{/if}\\n\\n<style>\\n  .spotify {\\n    position: relative;\\n    background-color: rgb(var(--theme-color));\\n    border-radius: var(--border-radius);\\n    overflow: hidden;\\n  }\\n</style>\\n"],"names":[],"mappings":"AA4BE,uBAAS,CACP,QAAQ,CAAE,QAAQ,CAClB,gBAAgB,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CACzC,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,QAAQ,CAAE,MACZ"}'
};
const SPOTIFY_URI = /(\w+)(?:\/|:)(\w+)(?:$|\?|")/;
const Spotify = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let parts;
  let { url } = $$props;
  if ($$props.url === void 0 && $$bindings.url && url !== void 0) $$bindings.url(url);
  $$result.css.add(css$3);
  parts = url.match(SPOTIFY_URI);
  return `${parts ? `<div class="spotify u-paddedBox svelte-18qlv77">${validate_component(Html, "Html").$$render($$result, { fat: true, size: "large" }, {}, {
    default: () => {
      return `${slots.default ? slots.default({}) : ``} <iframe title="Spotify"${add_attribute("src", `https://open.spotify.com/embed/${parts[1]}/${parts[2]}`, 0)} width="300" height="80" frameborder="0" allowtransparency allow="encrypted-media"></iframe>`;
    }
  })}</div>` : ``}`;
});
const css$2 = {
  code: ".toolbar.svelte-gk7pur{--visible:0;--height:auto;height:var(--height);margin-bottom:calc(var(--height) * -1);position:relative}.sticky.svelte-gk7pur{position:relative;transform:translateY(calc(-100% * (1 - var(--visible))));will-change:transform}.sticky.stuck.svelte-gk7pur{width:100%;padding:0.7em 0;border-bottom:2px solid currentColor;position:fixed;top:0;left:0;z-index:2;background-color:rgb(var(--document-background))}.content.svelte-gk7pur{display:flex;align-items:center;justify-content:space-between}.heading.svelte-gk7pur{flex:1 1 100%;font-size:1.25rem;font-family:var(--heading-font-family);line-height:var(--heading-line-height);font-weight:600;letter-spacing:-0.025em}@media(min-width: 900px){.heading.svelte-gk7pur{font-size:1.5rem}}.actions.svelte-gk7pur{flex:1 1 auto;display:flex;align-items:center;justify-content:space-between}.action.svelte-gk7pur:not(:last-child){margin-right:1em}@media(width <= 900px){.action.svelte-gk7pur:not(.primary){display:none}}",
  map: `{"version":3,"file":"Toolbar.svelte","sources":["Toolbar.svelte"],"sourcesContent":["<script>\\n  import { onMount } from 'svelte'\\n\\n  import { intersection } from '$lib/utils/intersection.js'\\n  import Button from '$lib/Button.svelte'\\n\\n  export let buttons = []\\n\\n  /** @type {string?} */\\n  export let heading = null\\n\\n  export let height = 0\\n\\n  let node\\n  let offset = 0\\n  let scrollY = 0\\n  let visible = 0\\n\\n  const measure = () => {\\n    offset = 0\\n    let parent = node\\n    while (parent) {\\n      offset += parent.offsetTop\\n      parent = parent.offsetParent\\n    }\\n  }\\n\\n  onMount(measure)\\n<\/script>\\n\\n<svelte:window bind:scrollY on:resize={measure} />\\n\\n<nav\\n  class=\\"toolbar\\"\\n  bind:this={node}\\n  style:--visible={visible.toFixed(2)}\\n  style:--height=\\"{height}px\\"\\n  use:intersection={{\\n    onintersect(entry) {\\n      if (scrollY > offset) {\\n        visible = 1 - entry.intersectionRatio\\n      } else {\\n        visible = 0\\n      }\\n    }\\n  }}>\\n  <div class=\\"sticky stuck\\" bind:offsetHeight={height}>\\n    <div class=\\"content u-container\\">\\n      {#if heading}\\n        <h2 class=\\"heading\\">{heading}</h2>\\n      {/if}\\n      <ul class=\\"actions\\">\\n        {#each buttons as { text, onclick, ...attrs }}\\n          <li class=\\"action\\" class:primary={attrs.primary}>\\n            <Button {...attrs} on:click={onclick}>{text}</Button>\\n          </li>\\n        {/each}\\n      </ul>\\n    </div>\\n  </div>\\n</nav>\\n\\n<style>\\n  .toolbar {\\n    --visible: 0;\\n    --height: auto;\\n\\n    height: var(--height);\\n    margin-bottom: calc(var(--height) * -1);\\n    position: relative;\\n  }\\n\\n  .sticky {\\n    position: relative;\\n    transform: translateY(calc(-100% * (1 - var(--visible))));\\n    will-change: transform;\\n  }\\n\\n  .sticky.stuck {\\n    width: 100%;\\n    padding: 0.7em 0;\\n    border-bottom: 2px solid currentColor;\\n    position: fixed;\\n    top: 0;\\n    left: 0;\\n    z-index: 2;\\n    background-color: rgb(var(--document-background));\\n  }\\n\\n  .content {\\n    display: flex;\\n    align-items: center;\\n    justify-content: space-between;\\n  }\\n\\n  .heading {\\n    flex: 1 1 100%;\\n    font-size: 1.25rem;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    font-weight: 600;\\n    letter-spacing: -0.025em;\\n  }\\n\\n  @media (min-width: 900px) {\\n    .heading {\\n      font-size: 1.5rem;\\n    }\\n  }\\n\\n  .actions {\\n    flex: 1 1 auto;\\n    display: flex;\\n    align-items: center;\\n    justify-content: space-between;\\n  }\\n\\n  .action:not(:last-child) {\\n    margin-right: 1em;\\n  }\\n\\n  @media (width <= 900px) {\\n    .action:not(.primary) {\\n      display: none;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AA+DE,sBAAS,CACP,SAAS,CAAE,CAAC,CACZ,QAAQ,CAAE,IAAI,CAEd,MAAM,CAAE,IAAI,QAAQ,CAAC,CACrB,aAAa,CAAE,KAAK,IAAI,QAAQ,CAAC,CAAC,CAAC,CAAC,EAAE,CAAC,CACvC,QAAQ,CAAE,QACZ,CAEA,qBAAQ,CACN,QAAQ,CAAE,QAAQ,CAClB,SAAS,CAAE,WAAW,KAAK,KAAK,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,IAAI,SAAS,CAAC,CAAC,CAAC,CAAC,CACzD,WAAW,CAAE,SACf,CAEA,OAAO,oBAAO,CACZ,KAAK,CAAE,IAAI,CACX,OAAO,CAAE,KAAK,CAAC,CAAC,CAChB,aAAa,CAAE,GAAG,CAAC,KAAK,CAAC,YAAY,CACrC,QAAQ,CAAE,KAAK,CACf,GAAG,CAAE,CAAC,CACN,IAAI,CAAE,CAAC,CACP,OAAO,CAAE,CAAC,CACV,gBAAgB,CAAE,IAAI,IAAI,qBAAqB,CAAC,CAClD,CAEA,sBAAS,CACP,OAAO,CAAE,IAAI,CACb,WAAW,CAAE,MAAM,CACnB,eAAe,CAAE,aACnB,CAEA,sBAAS,CACP,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,CACd,SAAS,CAAE,OAAO,CAClB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,GAAG,CAChB,cAAc,CAAE,QAClB,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,sBAAS,CACP,SAAS,CAAE,MACb,CACF,CAEA,sBAAS,CACP,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,CACd,OAAO,CAAE,IAAI,CACb,WAAW,CAAE,MAAM,CACnB,eAAe,CAAE,aACnB,CAEA,qBAAO,KAAK,WAAW,CAAE,CACvB,YAAY,CAAE,GAChB,CAEA,MAAO,CAAC,KAAK,CAAC,EAAE,CAAC,KAAK,CAAE,CACtB,qBAAO,KAAK,QAAQ,CAAE,CACpB,OAAO,CAAE,IACX,CACF"}`
};
const Toolbar = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { buttons = [] } = $$props;
  let { heading = null } = $$props;
  let { height = 0 } = $$props;
  let node;
  let visible = 0;
  if ($$props.buttons === void 0 && $$bindings.buttons && buttons !== void 0) $$bindings.buttons(buttons);
  if ($$props.heading === void 0 && $$bindings.heading && heading !== void 0) $$bindings.heading(heading);
  if ($$props.height === void 0 && $$bindings.height && height !== void 0) $$bindings.height(height);
  $$result.css.add(css$2);
  return ` <nav class="toolbar svelte-gk7pur"${add_styles({
    "--visible": visible.toFixed(2),
    "--height": `${height}px`
  })}${add_attribute("this", node, 0)}><div class="sticky stuck svelte-gk7pur"><div class="content u-container svelte-gk7pur">${heading ? `<h2 class="heading svelte-gk7pur">${escape(heading)}</h2>` : ``} <ul class="actions svelte-gk7pur">${each(buttons, ({ text, onclick, ...attrs }) => {
    return `<li class="${["action svelte-gk7pur", attrs.primary ? "primary" : ""].join(" ").trim()}">${validate_component(Button, "Button").$$render($$result, Object.assign({}, attrs), {}, {
      default: () => {
        return `${escape(text)}`;
      }
    })} </li>`;
  })}</ul></div></div> </nav>`;
});
const css$1 = {
  code: ".ticket.svelte-4pxesz.svelte-4pxesz{width:100%;position:relative}.everything.svelte-4pxesz.svelte-4pxesz{height:100%;position:relative;z-index:1;background-color:rgb(var(--theme-color));font-size:1.125rem;user-select:none;color:rgb(var(--theme-color-is-dark, 0, 0, 0));border-radius:var(--border-radius);border:2px solid black}.disabled.svelte-4pxesz .everything.svelte-4pxesz{color:rgb(108, 109, 112);background:rgb(218, 220, 226);box-shadow:none}.ticket.svelte-4pxesz:not(.disabled) .everything.svelte-4pxesz{transition:transform 150ms 20ms var(--ease-out)}.ticket.svelte-4pxesz:not(.disabled):hover .everything.svelte-4pxesz{transform:translateY(-0.8rem)}.ticket.svelte-4pxesz.svelte-4pxesz:not(.disabled)::before{content:'';display:block;width:92%;height:100%;position:absolute;left:4%;bottom:0;z-index:-1;background:black;border-radius:var(--border-radius)}.main.svelte-4pxesz.svelte-4pxesz{display:flex;flex-wrap:nowrap;align-items:flex-start;justify-content:space-between;margin-bottom:2rem;font-weight:600;text-align:right;font-family:var(--heading-font-family);line-height:var(--heading-line-height)}.day.svelte-4pxesz.svelte-4pxesz{display:block;margin-bottom:0.4em;text-align:left;text-transform:capitalize}.status.svelte-4pxesz.svelte-4pxesz{display:inline-block;padding:0.5em 0.7em;color:#fff;background-color:#000;border-radius:var(--border-radius)}.disabled.svelte-4pxesz .status.svelte-4pxesz{opacity:0.5}.icon.svelte-4pxesz.svelte-4pxesz{font-size:0.8em;position:relative;top:-0.1em;left:-0.2em}.date.svelte-4pxesz.svelte-4pxesz{margin-bottom:0.15em;margin-right:-0.03em;font-size:3.75rem;line-height:0.7;letter-spacing:-0.05em;display:block}.datetime.svelte-4pxesz .icon.svelte-4pxesz{top:0em;left:0.3em}.time.svelte-4pxesz.svelte-4pxesz{font-weight:normal;font-family:var(--document-font-family)}.details.svelte-4pxesz.svelte-4pxesz{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end}.detail.svelte-4pxesz.svelte-4pxesz{display:flex;flex-wrap:nowrap;align-items:baseline}strong.detail.svelte-4pxesz.svelte-4pxesz{font-weight:600;font-family:var(--heading-font-family);line-height:var(--heading-line-height);margin-bottom:0.25em}.link.svelte-4pxesz.svelte-4pxesz{display:inline-block;margin-top:0.45rem;margin-bottom:-0.35em;font-size:1.5rem}.link.svelte-4pxesz.svelte-4pxesz::before{content:'';position:absolute;inset:0}",
  map: `{"version":3,"file":"Ticket.svelte","sources":["Ticket.svelte"],"sourcesContent":["<script>\\n  import Symbol from './Symbol.svelte'\\n\\n  /** @type {null|'InStock'|'FewLeft'|'SoldOut'} */\\n  export let status = null\\n\\n  /** @type {Date} */\\n  export let date\\n\\n  export let location = null\\n  export let href = null\\n  export let name = null\\n<\/script>\\n\\n<article class=\\"ticket\\" class:disabled={status === 'SoldOut'}>\\n  <div class=\\"everything u-paddedBox\\">\\n    <div class=\\"main\\">\\n      <div>\\n        <strong class=\\"day\\">\\n          {date.toLocaleString('sv', { weekday: 'long' })}\\n        </strong>\\n        {#if status && status !== 'InStock'}\\n          <span class=\\"status u-textLabel\\">\\n            {status === 'FewLeft' ? 'Fåtal kvar' : 'Slutsåld'}\\n          </span>\\n        {/if}\\n      </div>\\n      <div class=\\"datetime\\">\\n        <time datetime={date.toJSON()}>\\n          <span class=\\"date\\">{date.getDate()}</span>\\n          <span class=\\"month u-textLabel\\">\\n            {date.toLocaleDateString('sv', { month: 'long' })}\\n          </span>\\n        </time>\\n        <span class=\\"time\\">\\n          <span class=\\"icon\\"><Symbol name=\\"clock\\" /></span>\\n          {date.toLocaleString('sv', {\\n            hour: '2-digit',\\n            minute: '2-digit',\\n            hourCycle: 'h23'\\n          })}\\n        </span>\\n      </div>\\n    </div>\\n    <div class=\\"details\\">\\n      <div>\\n        {#if name}\\n          <strong class=\\"detail\\">\\n            {name}\\n          </strong>\\n        {/if}\\n        {#if location}\\n          <span class=\\"detail\\">\\n            <span class=\\"icon\\"><Symbol name=\\"location\\" /></span>\\n            {location}\\n          </span>\\n        {/if}\\n      </div>\\n      {#if href && status !== 'SoldOut'}\\n        <a\\n          {href}\\n          on:click\\n          class=\\"link\\"\\n          target=\\"_blank\\"\\n          rel=\\"noopener noreferrer\\">\\n          <span class=\\"u-hiddenVisually\\">Boka biljett</span>\\n        </a>\\n      {/if}\\n    </div>\\n  </div>\\n</article>\\n\\n<style>\\n  .ticket {\\n    width: 100%;\\n    position: relative;\\n  }\\n\\n  .everything {\\n    height: 100%;\\n    position: relative;\\n    z-index: 1;\\n    background-color: rgb(var(--theme-color));\\n    font-size: 1.125rem;\\n    user-select: none;\\n    color: rgb(var(--theme-color-is-dark, 0, 0, 0));\\n    border-radius: var(--border-radius);\\n    border: 2px solid black;\\n  }\\n\\n  .disabled .everything {\\n    color: rgb(108, 109, 112);\\n    background: rgb(218, 220, 226);\\n    box-shadow: none;\\n  }\\n\\n  .ticket:not(.disabled) .everything {\\n    transition: transform 150ms 20ms var(--ease-out);\\n  }\\n\\n  .ticket:not(.disabled):hover .everything {\\n    transform: translateY(-0.8rem);\\n  }\\n\\n  .ticket:not(.disabled)::before {\\n    content: '';\\n    display: block;\\n    width: 92%;\\n    height: 100%;\\n    position: absolute;\\n    left: 4%;\\n    bottom: 0;\\n    z-index: -1;\\n    background: black;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .main {\\n    display: flex;\\n    flex-wrap: nowrap;\\n    align-items: flex-start;\\n    justify-content: space-between;\\n    margin-bottom: 2rem;\\n\\n    font-weight: 600;\\n    text-align: right;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n  }\\n\\n  .day {\\n    display: block;\\n    margin-bottom: 0.4em;\\n    text-align: left;\\n    text-transform: capitalize;\\n  }\\n\\n  .status {\\n    display: inline-block;\\n    padding: 0.5em 0.7em;\\n    color: #fff;\\n    background-color: #000;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .disabled .status {\\n    opacity: 0.5;\\n  }\\n\\n  .icon {\\n    font-size: 0.8em;\\n    position: relative;\\n    top: -0.1em;\\n    left: -0.2em;\\n  }\\n\\n  .date {\\n    margin-bottom: 0.15em;\\n    margin-right: -0.03em;\\n    font-size: 3.75rem;\\n    line-height: 0.7;\\n    letter-spacing: -0.05em;\\n    display: block;\\n  }\\n\\n  .datetime .icon {\\n    top: 0em;\\n    left: 0.3em;\\n  }\\n\\n  .time {\\n    font-weight: normal;\\n    font-family: var(--document-font-family);\\n  }\\n\\n  .details {\\n    display: flex;\\n    flex-wrap: wrap;\\n    justify-content: space-between;\\n    align-items: flex-end;\\n  }\\n\\n  .detail {\\n    display: flex;\\n    flex-wrap: nowrap;\\n    align-items: baseline;\\n  }\\n\\n  strong.detail {\\n    font-weight: 600;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    margin-bottom: 0.25em;\\n  }\\n\\n  .link {\\n    display: inline-block;\\n    margin-top: 0.45rem;\\n    margin-bottom: -0.35em;\\n    font-size: 1.5rem;\\n  }\\n\\n  .link::before {\\n    content: '';\\n    position: absolute;\\n    inset: 0;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAyEE,mCAAQ,CACN,KAAK,CAAE,IAAI,CACX,QAAQ,CAAE,QACZ,CAEA,uCAAY,CACV,MAAM,CAAE,IAAI,CACZ,QAAQ,CAAE,QAAQ,CAClB,OAAO,CAAE,CAAC,CACV,gBAAgB,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CACzC,SAAS,CAAE,QAAQ,CACnB,WAAW,CAAE,IAAI,CACjB,KAAK,CAAE,IAAI,IAAI,qBAAqB,CAAC,QAAQ,CAAC,CAAC,CAC/C,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,MAAM,CAAE,GAAG,CAAC,KAAK,CAAC,KACpB,CAEA,uBAAS,CAAC,yBAAY,CACpB,KAAK,CAAE,IAAI,GAAG,CAAC,CAAC,GAAG,CAAC,CAAC,GAAG,CAAC,CACzB,UAAU,CAAE,IAAI,GAAG,CAAC,CAAC,GAAG,CAAC,CAAC,GAAG,CAAC,CAC9B,UAAU,CAAE,IACd,CAEA,qBAAO,KAAK,SAAS,CAAC,CAAC,yBAAY,CACjC,UAAU,CAAE,SAAS,CAAC,KAAK,CAAC,IAAI,CAAC,IAAI,UAAU,CACjD,CAEA,qBAAO,KAAK,SAAS,CAAC,MAAM,CAAC,yBAAY,CACvC,SAAS,CAAE,WAAW,OAAO,CAC/B,CAEA,mCAAO,KAAK,SAAS,CAAC,QAAS,CAC7B,OAAO,CAAE,EAAE,CACX,OAAO,CAAE,KAAK,CACd,KAAK,CAAE,GAAG,CACV,MAAM,CAAE,IAAI,CACZ,QAAQ,CAAE,QAAQ,CAClB,IAAI,CAAE,EAAE,CACR,MAAM,CAAE,CAAC,CACT,OAAO,CAAE,EAAE,CACX,UAAU,CAAE,KAAK,CACjB,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,iCAAM,CACJ,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,MAAM,CACjB,WAAW,CAAE,UAAU,CACvB,eAAe,CAAE,aAAa,CAC9B,aAAa,CAAE,IAAI,CAEnB,WAAW,CAAE,GAAG,CAChB,UAAU,CAAE,KAAK,CACjB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CACxC,CAEA,gCAAK,CACH,OAAO,CAAE,KAAK,CACd,aAAa,CAAE,KAAK,CACpB,UAAU,CAAE,IAAI,CAChB,cAAc,CAAE,UAClB,CAEA,mCAAQ,CACN,OAAO,CAAE,YAAY,CACrB,OAAO,CAAE,KAAK,CAAC,KAAK,CACpB,KAAK,CAAE,IAAI,CACX,gBAAgB,CAAE,IAAI,CACtB,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,uBAAS,CAAC,qBAAQ,CAChB,OAAO,CAAE,GACX,CAEA,iCAAM,CACJ,SAAS,CAAE,KAAK,CAChB,QAAQ,CAAE,QAAQ,CAClB,GAAG,CAAE,MAAM,CACX,IAAI,CAAE,MACR,CAEA,iCAAM,CACJ,aAAa,CAAE,MAAM,CACrB,YAAY,CAAE,OAAO,CACrB,SAAS,CAAE,OAAO,CAClB,WAAW,CAAE,GAAG,CAChB,cAAc,CAAE,OAAO,CACvB,OAAO,CAAE,KACX,CAEA,uBAAS,CAAC,mBAAM,CACd,GAAG,CAAE,GAAG,CACR,IAAI,CAAE,KACR,CAEA,iCAAM,CACJ,WAAW,CAAE,MAAM,CACnB,WAAW,CAAE,IAAI,sBAAsB,CACzC,CAEA,oCAAS,CACP,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,eAAe,CAAE,aAAa,CAC9B,WAAW,CAAE,QACf,CAEA,mCAAQ,CACN,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,MAAM,CACjB,WAAW,CAAE,QACf,CAEA,MAAM,mCAAQ,CACZ,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,aAAa,CAAE,MACjB,CAEA,iCAAM,CACJ,OAAO,CAAE,YAAY,CACrB,UAAU,CAAE,OAAO,CACnB,aAAa,CAAE,OAAO,CACtB,SAAS,CAAE,MACb,CAEA,iCAAK,QAAS,CACZ,OAAO,CAAE,EAAE,CACX,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,CACT"}`
};
const Ticket = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { status = null } = $$props;
  let { date } = $$props;
  let { location = null } = $$props;
  let { href = null } = $$props;
  let { name = null } = $$props;
  if ($$props.status === void 0 && $$bindings.status && status !== void 0) $$bindings.status(status);
  if ($$props.date === void 0 && $$bindings.date && date !== void 0) $$bindings.date(date);
  if ($$props.location === void 0 && $$bindings.location && location !== void 0) $$bindings.location(location);
  if ($$props.href === void 0 && $$bindings.href && href !== void 0) $$bindings.href(href);
  if ($$props.name === void 0 && $$bindings.name && name !== void 0) $$bindings.name(name);
  $$result.css.add(css$1);
  return `<article class="${["ticket svelte-4pxesz", status === "SoldOut" ? "disabled" : ""].join(" ").trim()}"><div class="everything u-paddedBox svelte-4pxesz"><div class="main svelte-4pxesz"><div><strong class="day svelte-4pxesz">${escape(date.toLocaleString("sv", { weekday: "long" }))}</strong> ${status && status !== "InStock" ? `<span class="status u-textLabel svelte-4pxesz">${escape(status === "FewLeft" ? "Fåtal kvar" : "Slutsåld")}</span>` : ``}</div> <div class="datetime svelte-4pxesz"><time${add_attribute("datetime", date.toJSON(), 0)}><span class="date svelte-4pxesz">${escape(date.getDate())}</span> <span class="month u-textLabel">${escape(date.toLocaleDateString("sv", { month: "long" }))}</span></time> <span class="time svelte-4pxesz"><span class="icon svelte-4pxesz">${validate_component(Symbol$1, "Symbol").$$render($$result, { name: "clock" }, {}, {})}</span> ${escape(date.toLocaleString("sv", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }))}</span></div></div> <div class="details svelte-4pxesz"><div>${name ? `<strong class="detail svelte-4pxesz">${escape(name)}</strong>` : ``} ${location ? `<span class="detail svelte-4pxesz"><span class="icon svelte-4pxesz">${validate_component(Symbol$1, "Symbol").$$render($$result, { name: "location" }, {}, {})}</span> ${escape(location)}</span>` : ``}</div> ${href && status !== "SoldOut" ? `<a${add_attribute("href", href, 0)} class="link svelte-4pxesz" target="_blank" rel="noopener noreferrer"><span class="u-hiddenVisually" data-svelte-h="svelte-1kwyf6h">Boka biljett</span></a>` : ``}</div></div> </article>`;
});
const css = {
  code: ".shows.svelte-1y9hvln{scroll-margin-top:calc(var(--toolbar-height, 3rem) - 2px)}",
  map: `{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script context=\\"module\\">\\n  export const INITAIL_TICKET_COUNT = 9\\n<\/script>\\n\\n<script>\\n  import { asImageWidthSrcSet, asText } from '@prismicio/client'\\n  import { browser } from '$app/environment'\\n  import { parseJSON } from 'date-fns'\\n  import { page } from '$app/stores'\\n  import { onMount } from 'svelte'\\n\\n  import { intersection } from '$lib/utils/intersection.js'\\n  import Blockquote from '$lib/Blockquote.svelte'\\n  import FactsBox from '$lib/FactsBox.svelte'\\n  import RichText from '$lib/RichText.svelte'\\n  import GridCell from '$lib/GridCell.svelte'\\n  import { track } from '$lib/utils/track.js'\\n  import ShowMore from '$lib/ShowMore.svelte'\\n  import { resolve } from '$lib/prismic.js'\\n  import Hashtag from '$lib/Hashtag.svelte'\\n  import Spotify from '$lib/Spotify.svelte'\\n  import Masonry from '$lib/Masonry.svelte'\\n  import Toolbar from '$lib/Toolbar.svelte'\\n  import Trailer from '$lib/Trailer.svelte'\\n  import Ticket from '$lib/Ticket.svelte'\\n  import Intro from '$lib/Intro.svelte'\\n  import Embed from '$lib/Embed.svelte'\\n  import Event from '$lib/Event.svelte'\\n  import Html from '$lib/Html.svelte'\\n  import Grid from '$lib/Grid.svelte'\\n  import Card from '$lib/Card.svelte'\\n  import { asImageSrc } from '@prismicio/helpers'\\n\\n  export let data\\n\\n  $: videos = data.page.data.videos.filter((group) => group.video.embed_url)\\n  $: shows = data.production?.shows?.filter(\\n    (show) => +parseJSON(show.start) > Date.now()\\n  )\\n  $: team = data.page.data.team.filter(\\n    (slice) =>\\n      slice.slice_type === 'group' &&\\n      slice.primary.heading.length &&\\n      slice.items.length\\n  )\\n\\n  $: slices = data.page.data.body.reduce(function (acc, slice) {\\n    switch (slice.slice_type) {\\n      case 'link_blurb':\\n      case 'file_blurb':\\n      case 'any_blurb': {\\n        const prev = acc.at(-1)\\n        if (prev?.slice_type === '__blurbs') prev.items.push(slice)\\n        else acc.push({ slice_type: '__blurbs', items: [slice] })\\n        return acc\\n      }\\n      default:\\n        return acc.concat(slice)\\n    }\\n  }, [])\\n\\n  function blurbAsItem(slice) {\\n    switch (slice.slice_type) {\\n      case 'link_blurb':\\n        return {\\n          item_id: resolve(slice.primary.link),\\n          item_name: asText(slice.primary.link.data.title),\\n          item_category: 'Intern länk'\\n        }\\n      case 'file_blurb':\\n        return {\\n          item_id: slice.primary.file.url,\\n          item_name: asText(slice.primary.title),\\n          item_category: 'Länk till dokument eller bild'\\n        }\\n      case 'any_blurb':\\n        return {\\n          item_id: resolve(slice.primary.link),\\n          item_name: asText(slice.primary.title),\\n          item_category: 'Extern länk'\\n        }\\n      default:\\n        return null\\n    }\\n  }\\n\\n  const tracker = (event, items) => () => {\\n    track(event, { items: Array.isArray(items) ? items : [items] })\\n  }\\n\\n  const onclick = (list, items) => () => {\\n    track('select_item', {\\n      item_list_name: list,\\n      items: Array.isArray(items) ? items : [items]\\n    })\\n  }\\n\\n  const ontoggle = (event) => {\\n    event.currentTarget.scrollIntoView({\\n      behavior: 'smooth',\\n      block: 'nearest'\\n    })\\n  }\\n\\n  const small = browser ? window.matchMedia('(min-width: 600px)') : null\\n  const medium = browser ? window.matchMedia('(min-width: 800px)') : null\\n  const large = browser ? window.matchMedia('(min-width: 1000px)') : null\\n\\n  let tickets\\n  let toolbarHeight\\n  let isSmall = false\\n  let isMedium = false\\n  let isLarge = false\\n  let showAll = $page.url.searchParams.has('showAll')\\n\\n  onMount(measure)\\n\\n  /** @type {any[]} */\\n  $: actions = [\\n    data.production?.shows?.length\\n      ? {\\n          href: '#tickets',\\n          icon: 'calendar',\\n          text: 'Visa spelschema',\\n          onclick(event) {\\n            tickets.scrollIntoView({\\n              behavior: 'smooth'\\n            })\\n            event.preventDefault()\\n          }\\n        }\\n      : null,\\n    resolve(data.page.data.buy_link)\\n      ? {\\n          href: '/skolbokning',\\n          text: 'Skolbokning'\\n        }\\n      : null,\\n    resolve(data.page.data.buy_link)\\n      ? {\\n          text: 'Boka biljett',\\n          href: resolve(data.page.data.buy_link),\\n          onclick() {\\n            track('select_item', {\\n              items: [\\n                {\\n                  item_id: data.production.id,\\n                  item_name: data.production.name,\\n                  item_category: 'Föreställning',\\n                  item_category2: asText(data.page.data.title),\\n                  item_category3: parseJSON(\\n                    data.production.start\\n                  ).toLocaleDateString('sv')\\n                }\\n              ]\\n            })\\n          },\\n          primary: true,\\n          icon: 'arrow',\\n          target: '_blank',\\n          rel: 'noopener noreferrer'\\n        }\\n      : null\\n  ].filter(Boolean)\\n\\n  function onintersect() {\\n    track('view_item_list', {\\n      item_list_name: 'Föreställningar',\\n      items: shows.map(showAsItem)\\n    })\\n  }\\n\\n  function measure() {\\n    isSmall = Boolean(small?.matches)\\n    isMedium = Boolean(medium?.matches)\\n    isLarge = Boolean(large?.matches)\\n  }\\n\\n  function showAsItem(show) {\\n    return {\\n      item_id: show.id,\\n      item_name: show.name,\\n      item_category: 'Föreställning',\\n      item_category2: asText(data.page.data.title),\\n      item_category3: parseJSON(show.start).toLocaleDateString('sv')\\n    }\\n  }\\n\\n  function onShowAll(event) {\\n    showAll = true\\n    event.preventDefault()\\n  }\\n\\n  function heroImage(props) {\\n    if (!props.url) return null\\n\\n    const sources = asImageWidthSrcSet(props, {\\n      widths: [400, 600, 800, 1200, 1800, 2600]\\n    })\\n\\n    return {\\n      alt: props.alt || '',\\n      sizes: '100vw',\\n      srcset: sources?.srcset,\\n      src: sources?.src,\\n      ...props.dimensions\\n    }\\n  }\\n\\n  function resourceImage(props) {\\n    if (!props?.url) return null\\n    return {\\n      srcset: asImageWidthSrcSet(props, {\\n        widths: [200, 400, 600, 900, 1600],\\n        q: 60\\n      })?.srcset,\\n      sizes: '(min-width: 600px) 50vw, 100vw',\\n      alt: props.alt || '',\\n      src: asImageSrc(props, { crop: ['focalpoint'] }),\\n      ...props.dimensions\\n    }\\n  }\\n<\/script>\\n\\n<svelte:window on:resize={measure} />\\n\\n<div class=\\"u-container\\" style:--toolbar-height=\\"{toolbarHeight}px\\">\\n  <header>\\n    <Intro\\n      title={asText(data.page.data.title)}\\n      image={heroImage(data.page.data.image)}>\\n      <span slot=\\"badge\\">\\n        {[data.page.data.category, data.page.data.subheading]\\n          .filter(Boolean)\\n          .join(' – ')}\\n      </span>\\n      {#if data.page.data.hashtag && !videos.length}\\n        {@const href = resolve(data.page.data.hashtag_link)}\\n        {@const external = data.page.data.hashtag_link.target === '_blank'}\\n        {#if href}\\n          <a\\n            {href}\\n            target={external ? '_blank' : null}\\n            rel={external ? 'noopenere noreferrer' : null}>\\n            <Hashtag text={data.page.data.hashtag} />\\n          </a>\\n        {:else}\\n          <Hashtag text={data.page.data.hashtag} />\\n        {/if}\\n      {/if}\\n      <RichText slot=\\"text\\" content={data.page.data.description} />\\n    </Intro>\\n  </header>\\n\\n  <Event\\n    buttons={actions}\\n    image={data.page.data.poster.url ? data.page.data.poster : null}>\\n    <RichText content={data.page.data.about} />\\n  </Event>\\n\\n  <Toolbar\\n    bind:height={toolbarHeight}\\n    heading={asText(data.page.data.title)}\\n    buttons={actions} />\\n\\n  <div class=\\"u-spaceLg\\">\\n    <FactsBox items={data.page.data.details} />\\n  </div>\\n\\n  {#if !isSmall}\\n    {#if videos.length}\\n      <div class=\\"u-spaceLg u-posRelative\\">\\n        {#if data.page.data.hashtag}\\n          {@const href = resolve(data.page.data.hashtag_link)}\\n          {@const external = data.page.data.hashtag_link.target === '_blank'}\\n          {#if href}\\n            <a\\n              {href}\\n              target={external ? '_blank' : null}\\n              rel={external ? 'noopenere noreferrer' : null}>\\n              <Hashtag text={data.page.data.hashtag} />\\n            </a>\\n          {:else}\\n            <Hashtag text={data.page.data.hashtag} />\\n          {/if}\\n        {/if}\\n        {#if videos.length > 1}\\n          <div class=\\"u-uncontain\\">\\n            <Grid carousel>\\n              {#each videos as { video }}\\n                <GridCell>\\n                  <Embed content={video} />\\n                </GridCell>\\n              {/each}\\n            </Grid>\\n          </div>\\n        {:else}\\n          <Embed content={videos[0].video} />\\n        {/if}\\n      </div>\\n    {/if}\\n\\n    {@const spotify = data.page.data.media.filter(\\n      (slice) => slice.slice_type === 'spotify'\\n    )}\\n    {#if spotify.length === 1}\\n      <div class=\\"u-spaceMd\\">\\n        <Spotify url={spotify[0].primary.uri.embed_url}>\\n          <RichText content={spotify[0].primary.text} />\\n        </Spotify>\\n      </div>\\n    {:else if spotify.length > 1}\\n      <div class=\\"u-uncontain u-spaceMd\\">\\n        <Grid carousel>\\n          {#each spotify as slice}\\n            <GridCell>\\n              <Spotify url={slice.primary.uri.embed_url}>\\n                <RichText content={slice.primary.text} />\\n              </Spotify>\\n            </GridCell>\\n          {/each}\\n        </Grid>\\n      </div>\\n    {/if}\\n\\n    {@const images = data.page.data.media.filter(\\n      (slice) => slice.slice_type === 'image' && slice.primary.image.url\\n    )}\\n    {@const quotes = data.page.data.media.filter(\\n      (slice) => slice.slice_type === 'quote' && slice.primary.text.length\\n    )}\\n    {@const team = data.page.data.team.filter(\\n      (slice) =>\\n        slice.slice_type === 'group' &&\\n        slice.primary.heading.length &&\\n        slice.items.length\\n    )}\\n    {#if images.length || quotes.length || team.length}\\n      <Html class=\\"u-spaceMd\\">\\n        {#if images.length}\\n          <details on:toggle={ontoggle}>\\n            <summary>Bilder</summary>\\n            <div class=\\"u-uncontain\\">\\n              <Grid carousel>\\n                {#each images as slice}\\n                  <!-- {@const { dimensions, url, alt = '' } = slice.primary.image} -->\\n                  {@const { dimensions, alt = '' } = slice.primary.image}\\n                  {@const sources = asImageWidthSrcSet(slice.primary.image, {\\n                    widths: [400, 599, 900, 1500]\\n                  })}\\n                  <GridCell>\\n                    <figure class=\\"u-sizeFull\\">\\n                      <Html>\\n                        <div\\n                          class=\\"aspect\\"\\n                          style:--aspect={dimensions\\n                            ? (100 * dimensions.height) / dimensions.width\\n                            : null}>\\n                          <img\\n                            {alt}\\n                            class=\\"image\\"\\n                            srcset={sources?.srcset}\\n                            sizes=\\"(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw\\"\\n                            src={sources?.src}\\n                            {...dimensions} />\\n                        </div>\\n                        {#if slice.primary.caption}\\n                          <figcaption class=\\"muted small\\">\\n                            {slice.primary.caption}\\n                          </figcaption>\\n                        {/if}\\n                      </Html>\\n                    </figure>\\n                  </GridCell>\\n                {/each}\\n              </Grid>\\n            </div>\\n          </details>\\n        {/if}\\n\\n        {#if quotes.length}\\n          <details on:toggle={ontoggle}>\\n            <summary>Presscitat</summary>\\n            {#each quotes as slice}\\n              <div class=\\"u-spaceMd\\">\\n                <Blockquote>\\n                  <RichText slot=\\"text\\" content={slice.primary.text} />\\n                  <RichText slot=\\"cite\\" content={slice.primary.cite} />\\n                </Blockquote>\\n              </div>\\n            {/each}\\n          </details>\\n        {/if}\\n\\n        {#each team as slice}\\n          {@const hasImage = slice.items.some((item) => item.image.url)}\\n          <details on:toggle={ontoggle}>\\n            <summary>{asText(slice.primary.heading)}</summary>\\n            <Grid\\n              size={{ xs: hasImage ? '1of2' : null, md: '1of3', lg: '1of4' }}>\\n              {#each slice.items as item}\\n                <GridCell>\\n                  <article class=\\"u-sizeFull\\">\\n                    <Html>\\n                      {#if item.image.url}\\n                        {@const sources = asImageWidthSrcSet(item.image, {\\n                          widths: [200, 400, 800],\\n                          ar: '7:4'\\n                        })}\\n                        <img\\n                          sizes=\\"13em\\"\\n                          srcset={sources?.srcset}\\n                          style=\\"max-width: 13em !important; width: 100%\\"\\n                          alt={item.image.alt || ''}\\n                          src={sources?.src}\\n                          {...item.image.dimensions} />\\n                      {:else if hasImage}\\n                        <img\\n                          alt=\\"\\"\\n                          width=\\"200\\"\\n                          height={200 * (4 / 3)}\\n                          style=\\"max-width: 13em !important; width: 100%; background-color: {data\\n                            .page.data.theme || 'rgb(--color-gray-dark)'};\\" />\\n                      {/if}\\n                      {#if item.label}\\n                        <strong class=\\"u-textLabel u-nudgeMd\\">\\n                          {item.label}\\n                        </strong>\\n                      {/if}\\n                      <RichText content={item.text} />\\n                    </Html>\\n                  </article>\\n                </GridCell>\\n              {/each}\\n            </Grid>\\n          </details>\\n        {/each}\\n      </Html>\\n    {/if}\\n  {:else}\\n    <div class=\\"u-spaceLg\\">\\n      <Masonry\\n        let:item={slice}\\n        gap={isLarge ? 48 : isMedium ? 32 : 32}\\n        items={data.page.data.media.map((slice, index) => ({\\n          id: \`\${slice.slice_type}-\${index}\`,\\n          ...slice\\n        }))}>\\n        {#if slice.slice_type === 'image'}\\n          <!-- {@const { dimensions, url, alt = '' } = slice.primary.image} -->\\n          {@const { dimensions, alt = '' } = slice.primary.image}\\n          {@const sources = asImageWidthSrcSet(slice.primary.image, {\\n            widths: [400, 599, 900, 1500]\\n          })}\\n          <figure class=\\"u-sizeFull\\">\\n            <Html>\\n              <div\\n                class=\\"aspect\\"\\n                style:--aspect={dimensions\\n                  ? (100 * dimensions.height) / dimensions.width\\n                  : null}>\\n                <img\\n                  {alt}\\n                  class=\\"image\\"\\n                  srcset={sources?.srcset}\\n                  sizes=\\"(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw\\"\\n                  src={sources?.src}\\n                  {...dimensions} />\\n              </div>\\n              {#if slice.primary.caption}\\n                <figcaption class=\\"muted small\\">\\n                  {slice.primary.caption}\\n                </figcaption>\\n              {/if}\\n            </Html>\\n          </figure>\\n        {/if}\\n        {#if slice.slice_type === 'quote'}\\n          <Blockquote>\\n            <RichText slot=\\"text\\" content={slice.primary.text} />\\n            <RichText slot=\\"cite\\" content={slice.primary.cite} />\\n          </Blockquote>\\n        {/if}\\n        {#if slice.slice_type === 'spotify'}\\n          <Spotify url={slice.primary.uri.embed_url}>\\n            <RichText content={slice.primary.text} />\\n          </Spotify>\\n        {/if}\\n      </Masonry>\\n    </div>\\n\\n    {#if videos.length}\\n      {@const background = data.page.data.featured_background}\\n      {@const sources = asImageWidthSrcSet(background, {\\n        widths: [400, 900, 1800, 2600]\\n      })}\\n      <div class=\\"u-spaceLg\\">\\n        <Trailer\\n          background={background.url\\n            ? {\\n                src: sources?.src,\\n                sizes:\\n                  '(min-width: 2000px) 100vw, (min-width: 1600px) 120vw, (min-width: 1400px) 110vw, (min-width: 1000px) 130vw, 150vw',\\n                srcset: sources?.srcset,\\n                ...background.dimensions\\n              }\\n            : null}>\\n          <div slot=\\"primary\\">\\n            {#if data.page.data.hashtag}\\n              {@const href = resolve(data.page.data.hashtag_link)}\\n              {@const external =\\n                data.page.data.hashtag_link.target === '_blank'}\\n              {#if href}\\n                <a\\n                  {href}\\n                  target={external ? '_blank' : null}\\n                  rel={external ? 'noopenere noreferrer' : null}>\\n                  <Hashtag text={data.page.data.hashtag} />\\n                </a>\\n              {:else}\\n                <Hashtag text={data.page.data.hashtag} />\\n              {/if}\\n            {/if}\\n            <Embed content={videos[0].video} />\\n          </div>\\n          <div slot=\\"secondary\\">\\n            {#if videos.length > 1}\\n              <Grid size={{ md: \`1of\${videos.length - 1 < 3 ? 2 : 3}\` }}>\\n                {#each videos.slice(1) as { video }}\\n                  <GridCell>\\n                    <Embed content={video} />\\n                  </GridCell>\\n                {/each}\\n              </Grid>\\n            {/if}\\n          </div>\\n        </Trailer>\\n      </div>\\n    {/if}\\n\\n    {#if team.length}\\n      {#each team as slice, index}\\n        {@const hasImage = slice.items.some((item) => item.image.url)}\\n        <section class=\\"u-spaceMd\\">\\n          {#if index}\\n            <div class=\\"u-divider u-spaceLg\\" />\\n          {/if}\\n          <Html>\\n            <h2>{asText(slice.primary.heading)}</h2>\\n          </Html>\\n          <Grid\\n            class=\\"u-spaceMd\\"\\n            size={{ xs: hasImage ? '1of2' : null, md: '1of3', lg: '1of4' }}>\\n            {#each slice.items as item}\\n              <GridCell>\\n                <div class=\\"u-sizeFull\\">\\n                  <Html>\\n                    {#if item.image.url}\\n                      {@const sources = asImageWidthSrcSet(item.image, {\\n                        widths: [200, 400, 800],\\n                        ar: '7:5'\\n                      })}\\n                      <img\\n                        sizes=\\"13em\\"\\n                        srcset={sources?.srcset}\\n                        style=\\"max-width: 13em\\"\\n                        alt={item.image.alt || ''}\\n                        src={sources?.src}\\n                        width=\\"200\\"\\n                        height={200 * 1.4} />\\n                    {:else if hasImage}\\n                      <img\\n                        alt=\\"\\"\\n                        width=\\"200\\"\\n                        height={200 * 1.4}\\n                        style=\\"max-width: 13em !important; width: 100%; background-color: {data\\n                          .page.data.theme || 'rgb(--color-gray-dark)'};\\" />\\n                    {/if}\\n                    {#if item.label}\\n                      <strong class=\\"u-textLabel u-nudgeMd\\">\\n                        {item.label}\\n                      </strong>\\n                    {/if}\\n                    <RichText content={item.text} />\\n                  </Html>\\n                </div>\\n              </GridCell>\\n            {/each}\\n          </Grid>\\n        </section>\\n      {/each}\\n    {/if}\\n  {/if}\\n\\n  {#if shows?.length}\\n    <section\\n      id=\\"tickets\\"\\n      class=\\"shows u-spaceLg u-narrow\\"\\n      use:intersection={onintersect}\\n      bind:this={tickets}>\\n      <div class=\\"u-divider u-spaceLg\\" />\\n      <Html>\\n        <h2>Biljetter</h2>\\n      </Html>\\n      <Grid class=\\"u-spaceMd\\" slim appear size={{ md: '1of2', lg: '1of3' }}>\\n        {@const subset = shows.slice(\\n          0,\\n          showAll ? shows.length : INITAIL_TICKET_COUNT\\n        )}\\n        {#each subset as show, index (show.id)}\\n          <GridCell delay={\`\${(index - 3) * 150}ms\`}>\\n            <div class=\\"u-sizeFull u-flex\\">\\n              <Ticket\\n                on:click={onclick('Föreställningar', showAsItem(show))}\\n                name={show.name}\\n                href={show.shopUri}\\n                status={show.stockStatus}\\n                location={show.venue.name}\\n                date={parseJSON(show.start)} />\\n            </div>\\n          </GridCell>\\n        {/each}\\n      </Grid>\\n      {#if !showAll && shows.length > INITAIL_TICKET_COUNT}\\n        <ShowMore\\n          href={new URL('?showAll#tickets', $page.url)}\\n          on:click={onShowAll}>\\n          Visa fler\\n        </ShowMore>\\n      {/if}\\n    </section>\\n  {/if}\\n\\n  {#if data.resources?.length}\\n    <div class=\\"u-divider u-spaceLg\\" />\\n    {#each data.resources as resources, index}\\n      {#if index}\\n        <div class=\\"u-divider u-spaceLg\\" />\\n      {/if}\\n      <div class=\\"u-spaceSm\\">\\n        <Html size=\\"large\\">\\n          <h2>Är du pedagog?</h2>\\n          <RichText content={resources.primary.description}>\\n            <p>\\n              Det pedagogiska materialet har tagits fram av <span\\n                translate=\\"no\\">\\n                Unga Klaras\\n              </span>\\n              pedagoger och är till för er som har sett eller ska se föreställningen\\n              med er grupp och vill arbeta vidare kring delar av pjäsens tematik\\n              tillsammans.\\n              <a href=\\"/pedagog/pedagogiskt-material\\">Läs mer</a>\\n              .\\n            </p>\\n          </RichText>\\n        </Html>\\n      </div>\\n      <Grid\\n        class=\\"u-spaceMd\\"\\n        size={{ sm: '1of2', md: '1of2', lg: '1of3', xl: '1of4' }}>\\n        {#each resources.items as item}\\n          <GridCell>\\n            <Card\\n              size=\\"small\\"\\n              square\\n              on:click={onclick('Är du pedagog?', {\\n                item_id: item.file.url,\\n                item_name: item.name,\\n                item_category: 'Pedagogiskt material'\\n              })}\\n              title={item.name}\\n              image={resourceImage(item.image) ||\\n                resourceImage(data.page.data.poster)}\\n              color={data.page.data.theme}\\n              link={{ href: item.file.url, text: 'Ladda ner' }} />\\n          </GridCell>\\n        {/each}\\n      </Grid>\\n    {/each}\\n  {/if}\\n\\n  <!-- {#each slices as slice, index} -->\\n  {#each slices as slice}\\n    <div class=\\"slice slice-{slice.slice_type}\\">\\n      {#if slice.slice_type === '__blurbs'}\\n        <div\\n          use:intersection={tracker(\\n            'view_item_list',\\n            slice.items.map(blurbAsItem)\\n          )}>\\n          <Grid\\n            class=\\"u-spaceMd\\"\\n            size={{\\n              md: \`1of\${slice.items.length >= 3 ? 3 : 2}\`\\n            }}>\\n            {#each slice.items as item}\\n              {#if item.slice_type === 'link_blurb'}\\n                {@const href = resolve(item.primary.link)}\\n                {#if href}\\n                  <GridCell>\\n                    <!-- <pre>{JSON.stringify(item.primary.link.data, null, 2)}</pre> -->\\n                    <Card\\n                      on:click={tracker('select_item', blurbAsItem(item))}\\n                      title={asText(item.primary.link.data?.shortname) ||\\n                        asText(item.primary.link.data?.title)}\\n                      image={resourceImage(\\n                        item.primary.link.data?.featured_image\\n                      )}\\n                      color={item.primary.color ||\\n                        item.primary.link.data?.theme}\\n                      link={{ href, text: item.primary.link.data?.cta }}>\\n                      <RichText content={item.primary.link.data?.description} />\\n                    </Card>\\n                  </GridCell>\\n                {/if}\\n              {/if}\\n\\n              {#if item.slice_type === 'file_blurb'}\\n                {#if item.primary.file.url}\\n                  <GridCell>\\n                    <Card\\n                      on:click={tracker('select_item', blurbAsItem(item))}\\n                      title={asText(item.primary.title)}\\n                      image={resourceImage(item.primary.image)}\\n                      color={item.primary.color}\\n                      link={{ href: item.primary.file.url }}>\\n                      <RichText content={item.primary.text} />\\n                    </Card>\\n                  </GridCell>\\n                {/if}\\n              {/if}\\n\\n              {#if item.slice_type === 'any_blurb'}\\n                {@const href = resolve(item.primary.link)}\\n                {#if href}\\n                  <GridCell>\\n                    <Card\\n                      on:click={tracker('select_item', blurbAsItem(item))}\\n                      title={asText(item.primary.title)}\\n                      image={item.primary\\n                        ? resourceImage(item.primary.image)\\n                        : null}\\n                      color={item.primary.color}\\n                      link={{ href }}>\\n                      <RichText content={item.primary.text} />\\n                    </Card>\\n                  </GridCell>\\n                {/if}\\n              {/if}\\n            {/each}\\n          </Grid>\\n        </div>\\n      {/if}\\n\\n      {#if slice.slice_type === 'heading'}\\n        {@const heading = asText(slice.primary.heading)}\\n        {#if heading}\\n          {#if slice.primary.divider}\\n            <div class=\\"u-divider u-spaceLg\\" />\\n          {/if}\\n          <Html\\n            size=\\"large\\"\\n            class={slice.primary.divider ? 'u-spaceSm' : 'u-spaceLg'}>\\n            <h2>{heading}</h2>\\n            <RichText content={slice.primary.text} />\\n          </Html>\\n        {/if}\\n      {/if}\\n    </div>\\n  {/each}\\n</div>\\n\\n<style>\\n  .shows {\\n    scroll-margin-top: calc(var(--toolbar-height, 3rem) - 2px);\\n  }\\n</style>\\n"],"names":[],"mappings":"AAqwBE,qBAAO,CACL,iBAAiB,CAAE,KAAK,IAAI,gBAAgB,CAAC,KAAK,CAAC,CAAC,CAAC,CAAC,GAAG,CAC3D"}`
};
const INITAIL_TICKET_COUNT = 9;
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let videos;
  let shows;
  let slices;
  let actions;
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let { data } = $$props;
  let tickets;
  let toolbarHeight;
  let showAll = $page.url.searchParams.has("showAll");
  function heroImage(props) {
    if (!props.url) return null;
    const sources = asImageWidthSrcSet(props, {
      widths: [400, 600, 800, 1200, 1800, 2600]
    });
    return {
      alt: props.alt || "",
      sizes: "100vw",
      srcset: sources?.srcset,
      src: sources?.src,
      ...props.dimensions
    };
  }
  function resourceImage(props) {
    if (!props?.url) return null;
    return {
      srcset: asImageWidthSrcSet(props, {
        widths: [200, 400, 600, 900, 1600],
        q: 60
      })?.srcset,
      sizes: "(min-width: 600px) 50vw, 100vw",
      alt: props.alt || "",
      src: asImageSrc(props, { crop: ["focalpoint"] }),
      ...props.dimensions
    };
  }
  if ($$props.data === void 0 && $$bindings.data && data !== void 0) $$bindings.data(data);
  $$result.css.add(css);
  let $$settled;
  let $$rendered;
  let previous_head = $$result.head;
  do {
    $$settled = true;
    $$result.head = previous_head;
    videos = data.page.data.videos.filter((group) => group.video.embed_url);
    shows = data.production?.shows?.filter((show) => +parseJSON(show.start) > Date.now());
    data.page.data.team.filter((slice) => slice.slice_type === "group" && slice.primary.heading.length && slice.items.length);
    slices = data.page.data.body.reduce(
      function(acc, slice) {
        switch (slice.slice_type) {
          case "link_blurb":
          case "file_blurb":
          case "any_blurb": {
            const prev = acc.at(-1);
            if (prev?.slice_type === "__blurbs") prev.items.push(slice);
            else acc.push({ slice_type: "__blurbs", items: [slice] });
            return acc;
          }
          default:
            return acc.concat(slice);
        }
      },
      []
    );
    actions = [
      data.production?.shows?.length ? {
        href: "#tickets",
        icon: "calendar",
        text: "Visa spelschema",
        onclick(event) {
          tickets.scrollIntoView({ behavior: "smooth" });
          event.preventDefault();
        }
      } : null,
      resolve(data.page.data.buy_link) ? {
        href: "/skolbokning",
        text: "Skolbokning"
      } : null,
      resolve(data.page.data.buy_link) ? {
        text: "Boka biljett",
        href: resolve(data.page.data.buy_link),
        onclick() {
          track("select_item", {
            items: [
              {
                item_id: data.production.id,
                item_name: data.production.name,
                item_category: "Föreställning",
                item_category2: asText(data.page.data.title),
                item_category3: parseJSON(data.production.start).toLocaleDateString("sv")
              }
            ]
          });
        },
        primary: true,
        icon: "arrow",
        target: "_blank",
        rel: "noopener noreferrer"
      } : null
    ].filter(Boolean);
    $$rendered = ` <div class="u-container"${add_styles({ "--toolbar-height": `${toolbarHeight}px` })}><header>${validate_component(Intro, "Intro").$$render(
      $$result,
      {
        title: asText(data.page.data.title),
        image: heroImage(data.page.data.image)
      },
      {},
      {
        text: () => {
          return `${validate_component(RichText, "RichText").$$render(
            $$result,
            {
              slot: "text",
              content: data.page.data.description
            },
            {},
            {}
          )}`;
        },
        badge: () => {
          return `<span slot="badge">${escape([data.page.data.category, data.page.data.subheading].filter(Boolean).join(" – "))}</span>`;
        },
        default: () => {
          return `${data.page.data.hashtag && !videos.length ? (() => {
            let href = resolve(data.page.data.hashtag_link), external = data.page.data.hashtag_link.target === "_blank";
            return `  ${href ? `<a${add_attribute("href", href, 0)}${add_attribute("target", external ? "_blank" : null, 0)}${add_attribute("rel", external ? "noopenere noreferrer" : null, 0)}>${validate_component(Hashtag, "Hashtag").$$render($$result, { text: data.page.data.hashtag }, {}, {})}</a>` : `${validate_component(Hashtag, "Hashtag").$$render($$result, { text: data.page.data.hashtag }, {}, {})}`}`;
          })() : ``}`;
        }
      }
    )}</header> ${validate_component(Event, "Event").$$render(
      $$result,
      {
        buttons: actions,
        image: data.page.data.poster.url ? data.page.data.poster : null
      },
      {},
      {
        default: () => {
          return `${validate_component(RichText, "RichText").$$render($$result, { content: data.page.data.about }, {}, {})}`;
        }
      }
    )} ${validate_component(Toolbar, "Toolbar").$$render(
      $$result,
      {
        heading: asText(data.page.data.title),
        buttons: actions,
        height: toolbarHeight
      },
      {
        height: ($$value) => {
          toolbarHeight = $$value;
          $$settled = false;
        }
      },
      {}
    )} <div class="u-spaceLg">${validate_component(FactsBox, "FactsBox").$$render($$result, { items: data.page.data.details }, {}, {})}</div> ${(() => {
      let spotify = data.page.data.media.filter((slice) => slice.slice_type === "spotify"), images = data.page.data.media.filter((slice) => slice.slice_type === "image" && slice.primary.image.url), quotes = data.page.data.media.filter((slice) => slice.slice_type === "quote" && slice.primary.text.length), team = data.page.data.team.filter((slice) => slice.slice_type === "group" && slice.primary.heading.length && slice.items.length);
      return `${videos.length ? `<div class="u-spaceLg u-posRelative">${data.page.data.hashtag ? (() => {
        let href = resolve(data.page.data.hashtag_link), external = data.page.data.hashtag_link.target === "_blank";
        return `  ${href ? `<a${add_attribute("href", href, 0)}${add_attribute("target", external ? "_blank" : null, 0)}${add_attribute("rel", external ? "noopenere noreferrer" : null, 0)}>${validate_component(Hashtag, "Hashtag").$$render($$result, { text: data.page.data.hashtag }, {}, {})}</a>` : `${validate_component(Hashtag, "Hashtag").$$render($$result, { text: data.page.data.hashtag }, {}, {})}`}`;
      })() : ``} ${videos.length > 1 ? `<div class="u-uncontain">${validate_component(Grid, "Grid").$$render($$result, { carousel: true }, {}, {
        default: () => {
          return `${each(videos, ({ video }) => {
            return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
              default: () => {
                return `${validate_component(Embed, "Embed").$$render($$result, { content: video }, {}, {})} `;
              }
            })}`;
          })}`;
        }
      })}</div>` : `${validate_component(Embed, "Embed").$$render($$result, { content: videos[0].video }, {}, {})}`}</div>` : ``}  ${spotify.length === 1 ? `<div class="u-spaceMd">${validate_component(Spotify, "Spotify").$$render($$result, { url: spotify[0].primary.uri.embed_url }, {}, {
        default: () => {
          return `${validate_component(RichText, "RichText").$$render($$result, { content: spotify[0].primary.text }, {}, {})}`;
        }
      })}</div>` : `${spotify.length > 1 ? `<div class="u-uncontain u-spaceMd">${validate_component(Grid, "Grid").$$render($$result, { carousel: true }, {}, {
        default: () => {
          return `${each(spotify, (slice) => {
            return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
              default: () => {
                return `${validate_component(Spotify, "Spotify").$$render($$result, { url: slice.primary.uri.embed_url }, {}, {
                  default: () => {
                    return `${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})} `;
                  }
                })} `;
              }
            })}`;
          })}`;
        }
      })}</div>` : ``}`}    ${images.length || quotes.length || team.length ? `${validate_component(Html, "Html").$$render($$result, { class: "u-spaceMd" }, {}, {
        default: () => {
          return `${images.length ? `<details><summary data-svelte-h="svelte-mtcgha">Bilder</summary> <div class="u-uncontain">${validate_component(Grid, "Grid").$$render($$result, { carousel: true }, {}, {
            default: () => {
              return `${each(images, (slice) => {
                let { dimensions, alt = "" } = slice.primary.image, sources = asImageWidthSrcSet(slice.primary.image, { widths: [400, 599, 900, 1500] });
                return `   ${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                  default: () => {
                    return `<figure class="u-sizeFull">${validate_component(Html, "Html").$$render($$result, {}, {}, {
                      default: () => {
                        return `<div class="aspect"${add_styles({
                          "--aspect": dimensions ? 100 * dimensions.height / dimensions.width : null
                        })}><img${spread(
                          [
                            { alt: escape_attribute_value(alt) },
                            { class: "image" },
                            {
                              srcset: escape_attribute_value(sources?.srcset)
                            },
                            {
                              sizes: "(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw"
                            },
                            {
                              src: escape_attribute_value(sources?.src)
                            },
                            escape_object(dimensions)
                          ],
                          { classes: "svelte-1y9hvln" }
                        )}></div> ${slice.primary.caption ? `<figcaption class="muted small">${escape(slice.primary.caption)} </figcaption>` : ``} `;
                      }
                    })}</figure> `;
                  }
                })}`;
              })}`;
            }
          })}</div></details>` : ``} ${quotes.length ? `<details><summary data-svelte-h="svelte-qlzv5w">Presscitat</summary> ${each(quotes, (slice) => {
            return `<div class="u-spaceMd">${validate_component(Blockquote, "Blockquote").$$render($$result, {}, {}, {
              cite: () => {
                return `${validate_component(RichText, "RichText").$$render(
                  $$result,
                  {
                    slot: "cite",
                    content: slice.primary.cite
                  },
                  {},
                  {}
                )}`;
              },
              text: () => {
                return `${validate_component(RichText, "RichText").$$render(
                  $$result,
                  {
                    slot: "text",
                    content: slice.primary.text
                  },
                  {},
                  {}
                )}`;
              }
            })} </div>`;
          })}</details>` : ``} ${each(team, (slice) => {
            let hasImage = slice.items.some((item) => item.image.url);
            return ` <details><summary>${escape(asText(slice.primary.heading))}</summary> ${validate_component(Grid, "Grid").$$render(
              $$result,
              {
                size: {
                  xs: hasImage ? "1of2" : null,
                  md: "1of3",
                  lg: "1of4"
                }
              },
              {},
              {
                default: () => {
                  return `${each(slice.items, (item) => {
                    return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                      default: () => {
                        return `<article class="u-sizeFull">${validate_component(Html, "Html").$$render($$result, {}, {}, {
                          default: () => {
                            return `${item.image.url ? (() => {
                              let sources = asImageWidthSrcSet(item.image, { widths: [200, 400, 800], ar: "7:4" });
                              return ` <img${spread(
                                [
                                  { sizes: "13em" },
                                  {
                                    srcset: escape_attribute_value(sources?.srcset)
                                  },
                                  {
                                    style: "max-width: 13em !important; width: 100%"
                                  },
                                  {
                                    alt: escape_attribute_value(item.image.alt || "")
                                  },
                                  {
                                    src: escape_attribute_value(sources?.src)
                                  },
                                  escape_object(item.image.dimensions)
                                ],
                                { classes: "svelte-1y9hvln" }
                              )}>`;
                            })() : `${hasImage ? `<img alt="" width="200"${add_attribute("height", 200 * (4 / 3), 0)} style="${"max-width: 13em !important; width: 100%; background-color: " + escape(data.page.data.theme || "rgb(--color-gray-dark)", true) + ";"}">` : ``}`} ${item.label ? `<strong class="u-textLabel u-nudgeMd">${escape(item.label)} </strong>` : ``} ${validate_component(RichText, "RichText").$$render($$result, { content: item.text }, {}, {})} `;
                          }
                        })}</article> `;
                      }
                    })}`;
                  })} `;
                }
              }
            )} </details>`;
          })}`;
        }
      })}` : ``}`;
    })()} ${shows?.length ? `<section id="tickets" class="shows u-spaceLg u-narrow svelte-1y9hvln"${add_attribute("this", tickets, 0)}><div class="u-divider u-spaceLg"></div> ${validate_component(Html, "Html").$$render($$result, {}, {}, {
      default: () => {
        return `<h2 data-svelte-h="svelte-iua3nl">Biljetter</h2>`;
      }
    })} ${validate_component(Grid, "Grid").$$render(
      $$result,
      {
        class: "u-spaceMd",
        slim: true,
        appear: true,
        size: { md: "1of2", lg: "1of3" }
      },
      {},
      {
        default: () => {
          let subset = shows.slice(0, showAll ? shows.length : INITAIL_TICKET_COUNT);
          return `${each(subset, (show, index) => {
            return `${validate_component(GridCell, "GridCell").$$render($$result, { delay: `${(index - 3) * 150}ms` }, {}, {
              default: () => {
                return `<div class="u-sizeFull u-flex">${validate_component(Ticket, "Ticket").$$render(
                  $$result,
                  {
                    name: show.name,
                    href: show.shopUri,
                    status: show.stockStatus,
                    location: show.venue.name,
                    date: parseJSON(show.start)
                  },
                  {},
                  {}
                )}</div> `;
              }
            })}`;
          })}`;
        }
      }
    )} ${!showAll && shows.length > INITAIL_TICKET_COUNT ? `${validate_component(ShowMore, "ShowMore").$$render(
      $$result,
      {
        href: new URL("?showAll#tickets", $page.url)
      },
      {},
      {
        default: () => {
          return `Visa fler`;
        }
      }
    )}` : ``}</section>` : ``} ${data.resources?.length ? `<div class="u-divider u-spaceLg"></div> ${each(data.resources, (resources, index) => {
      return `${index ? `<div class="u-divider u-spaceLg"></div>` : ``} <div class="u-spaceSm">${validate_component(Html, "Html").$$render($$result, { size: "large" }, {}, {
        default: () => {
          return `<h2 data-svelte-h="svelte-1ansctx">Är du pedagog?</h2> ${validate_component(RichText, "RichText").$$render($$result, { content: resources.primary.description }, {}, {
            default: () => {
              return `<p data-svelte-h="svelte-nvmi0i">Det pedagogiska materialet har tagits fram av <span translate="no">Unga Klaras</span>
              pedagoger och är till för er som har sett eller ska se föreställningen
              med er grupp och vill arbeta vidare kring delar av pjäsens tematik
              tillsammans.
              <a href="/pedagog/pedagogiskt-material">Läs mer</a>
              .</p> `;
            }
          })} `;
        }
      })}</div> ${validate_component(Grid, "Grid").$$render(
        $$result,
        {
          class: "u-spaceMd",
          size: {
            sm: "1of2",
            md: "1of2",
            lg: "1of3",
            xl: "1of4"
          }
        },
        {},
        {
          default: () => {
            return `${each(resources.items, (item) => {
              return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                default: () => {
                  return `${validate_component(Card, "Card").$$render(
                    $$result,
                    {
                      size: "small",
                      square: true,
                      title: item.name,
                      image: resourceImage(item.image) || resourceImage(data.page.data.poster),
                      color: data.page.data.theme,
                      link: { href: item.file.url, text: "Ladda ner" }
                    },
                    {},
                    {}
                  )} `;
                }
              })}`;
            })} `;
          }
        }
      )}`;
    })}` : ``}  ${each(slices, (slice) => {
      return `<div class="${"slice slice-" + escape(slice.slice_type, true) + " svelte-1y9hvln"}">${slice.slice_type === "__blurbs" ? `<div>${validate_component(Grid, "Grid").$$render(
        $$result,
        {
          class: "u-spaceMd",
          size: {
            md: `1of${slice.items.length >= 3 ? 3 : 2}`
          }
        },
        {},
        {
          default: () => {
            return `${each(slice.items, (item) => {
              return `${item.slice_type === "link_blurb" ? (() => {
                let href = resolve(item.primary.link);
                return ` ${href ? `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                  default: () => {
                    return ` ${validate_component(Card, "Card").$$render(
                      $$result,
                      {
                        title: asText(item.primary.link.data?.shortname) || asText(item.primary.link.data?.title),
                        image: resourceImage(item.primary.link.data?.featured_image),
                        color: item.primary.color || item.primary.link.data?.theme,
                        link: { href, text: item.primary.link.data?.cta }
                      },
                      {},
                      {
                        default: () => {
                          return `${validate_component(RichText, "RichText").$$render(
                            $$result,
                            {
                              content: item.primary.link.data?.description
                            },
                            {},
                            {}
                          )} `;
                        }
                      }
                    )} `;
                  }
                })}` : ``}`;
              })() : ``} ${item.slice_type === "file_blurb" ? `${item.primary.file.url ? `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                default: () => {
                  return `${validate_component(Card, "Card").$$render(
                    $$result,
                    {
                      title: asText(item.primary.title),
                      image: resourceImage(item.primary.image),
                      color: item.primary.color,
                      link: { href: item.primary.file.url }
                    },
                    {},
                    {
                      default: () => {
                        return `${validate_component(RichText, "RichText").$$render($$result, { content: item.primary.text }, {}, {})} `;
                      }
                    }
                  )} `;
                }
              })}` : ``}` : ``} ${item.slice_type === "any_blurb" ? (() => {
                let href = resolve(item.primary.link);
                return ` ${href ? `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                  default: () => {
                    return `${validate_component(Card, "Card").$$render(
                      $$result,
                      {
                        title: asText(item.primary.title),
                        image: item.primary ? resourceImage(item.primary.image) : null,
                        color: item.primary.color,
                        link: { href }
                      },
                      {},
                      {
                        default: () => {
                          return `${validate_component(RichText, "RichText").$$render($$result, { content: item.primary.text }, {}, {})} `;
                        }
                      }
                    )} `;
                  }
                })}` : ``}`;
              })() : ``}`;
            })} `;
          }
        }
      )} </div>` : ``} ${slice.slice_type === "heading" ? (() => {
        let heading = asText(slice.primary.heading);
        return ` ${heading ? `${slice.primary.divider ? `<div class="u-divider u-spaceLg"></div>` : ``} ${validate_component(Html, "Html").$$render(
          $$result,
          {
            size: "large",
            class: slice.primary.divider ? "u-spaceSm" : "u-spaceLg"
          },
          {},
          {
            default: () => {
              return `<h2>${escape(heading)}</h2> ${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})} `;
            }
          }
        )}` : ``}`;
      })() : ``} </div>`;
    })} </div>`;
  } while (!$$settled);
  $$unsubscribe_page();
  return $$rendered;
});
export {
  INITAIL_TICKET_COUNT,
  Page as default
};
