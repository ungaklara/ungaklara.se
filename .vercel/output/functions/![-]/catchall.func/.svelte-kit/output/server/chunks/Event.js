import { c as create_ssr_component, d as escape, v as validate_component, e as each } from "./ssr.js";
import { B as Button, F as Framed } from "./Framed.js";
import { H as Html } from "./Html.js";
import { asImageWidthSrcSet } from "@prismicio/helpers";
function track(event, props) {
  return;
}
const css = {
  code: ".event.svelte-pjf9wx.svelte-pjf9wx{display:flex;flex-direction:column;position:relative;z-index:0;margin-top:2.5rem}.teaser.svelte-pjf9wx.svelte-pjf9wx{margin-top:0}.body.svelte-pjf9wx.svelte-pjf9wx{display:flex;flex-direction:column}@media(min-width: 600px){.event.svelte-pjf9wx.svelte-pjf9wx{flex-direction:row;flex-wrap:wrap;margin-top:5rem}.teaser.svelte-pjf9wx.svelte-pjf9wx{margin-top:0}.teaser.svelte-pjf9wx .body.svelte-pjf9wx{flex-basis:70%}}@media(min-width: 1000px){.body.svelte-pjf9wx.svelte-pjf9wx{flex-basis:68%}}.image.svelte-pjf9wx.svelte-pjf9wx{position:relative;z-index:-1}.teaser.svelte-pjf9wx .image.svelte-pjf9wx{margin-bottom:2rem;max-width:14rem;order:-1}.event.svelte-pjf9wx:not(.teaser) .image.svelte-pjf9wx{display:none}@media(min-width: 600px){.teaser.svelte-pjf9wx .image.svelte-pjf9wx{margin-bottom:0}.teaser.svelte-pjf9wx .image.svelte-pjf9wx{display:block;order:-1;flex-basis:30%;padding-right:2rem;position:relative}.teaser.svelte-pjf9wx .image.svelte-pjf9wx{margin-bottom:-2rem}}@media(min-width: 800px){.teaser.svelte-pjf9wx .image.svelte-pjf9wx{padding-right:3rem}.event.svelte-pjf9wx.svelte-pjf9wx:not(.teaser){flex-wrap:nowrap;gap:4rem}.event.svelte-pjf9wx:not(.teaser) .image.svelte-pjf9wx{display:block;order:-1;flex-basis:auto;max-width:25rem}}@media(min-width: 1000px){.teaser.svelte-pjf9wx .image.svelte-pjf9wx{flex-basis:32%;padding-right:6rem}.event.svelte-pjf9wx.svelte-pjf9wx:not(.teaser){flex-wrap:nowrap;gap:6rem}.teaser.svelte-pjf9wx .image.svelte-pjf9wx{max-width:21rem}}.actions.svelte-pjf9wx.svelte-pjf9wx{display:flex;flex-wrap:wrap;gap:0.5rem;margin:var(--space-sm) 0 0}.event.svelte-pjf9wx:not(.teaser) .actions.svelte-pjf9wx{margin:0 0 2.5rem;order:-1;gap:0.75rem}@media(min-width: 600px){.teaser.svelte-pjf9wx .actions.svelte-pjf9wx{margin-bottom:0}.event.svelte-pjf9wx:not(.teaser) .actions.svelte-pjf9wx{order:2;margin:2rem 0 1rem;gap:1.25rem}.event.svelte-pjf9wx:not(.teaser) .action.svelte-pjf9wx{flex:0 1 auto}}@media(min-width: 1000px){.event.svelte-pjf9wx:not(.teaser) .actions.svelte-pjf9wx{margin-bottom:2rem}}",
  map: `{"version":3,"file":"Event.svelte","sources":["Event.svelte"],"sourcesContent":["<script>\\n  import Button from './Button.svelte'\\n  import Framed from './Framed.svelte'\\n  import Html from './Html.svelte'\\n  import { asImageWidthSrcSet } from '@prismicio/helpers'\\n\\n  export let teaser = false\\n  \\n  /** @type {object?} */\\n  export let image = null\\n\\n  /** @type {string?} */\\n  export let label = null\\n\\n  /** @type {{ [key: string]: any, text: string }[]}*/\\n  export let buttons = []\\n\\n  let imageAttrs = null\\n  $: if (image?.url) {\\n    const sources = asImageWidthSrcSet(image, {widths: [400, 600, 900]})\\n    imageAttrs = {\\n      srcset: sources?.srcset,\\n      alt: image.alt || '',\\n      sizes: '(min-width: 600px) 25vw, 50vw',\\n      src: sources?.src,\\n      ...image.dimensions\\n    }\\n  }\\n<\/script>\\n\\n<div class=\\"event\\" class:teaser>\\n  <div class=\\"body\\">\\n    {#if label}\\n      <span class=\\"u-textLabel\\">{label}</span>\\n    {/if}\\n    <Html size=\\"large\\" class={label ? 'u-nudgeMd' : ''}>\\n      <slot />\\n    </Html>\\n    {#if buttons?.length}\\n      <div class=\\"actions\\">\\n        {#each buttons as { text, onclick, ...attrs }}\\n          <span class=\\"action\\">\\n            <Button {...attrs} on:click={onclick}>{text}</Button>\\n          </span>\\n        {/each}\\n      </div>\\n    {/if}\\n  </div>\\n  <div class=\\"image\\"><Framed size=\\"flexible\\" {...imageAttrs} /></div>\\n</div>\\n\\n<style>\\n  .event {\\n    display: flex;\\n    flex-direction: column;\\n    position: relative;\\n    z-index: 0;\\n    margin-top: 2.5rem;\\n  }\\n\\n  .teaser {\\n    margin-top: 0;\\n  }\\n\\n  .body {\\n    display: flex;\\n    flex-direction: column;\\n  }\\n\\n  @media (min-width: 600px) {\\n    .event {\\n      flex-direction: row;\\n      flex-wrap: wrap;\\n      margin-top: 5rem;\\n    }\\n\\n    .teaser {\\n      margin-top: 0;\\n    }\\n\\n    .teaser .body {\\n      flex-basis: 70%;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .body {\\n      flex-basis: 68%;\\n    }\\n  }\\n\\n  .image {\\n    position: relative;\\n    z-index: -1;\\n  }\\n\\n  .teaser .image {\\n    margin-bottom: 2rem;\\n    max-width: 14rem;\\n    order: -1;\\n  }\\n\\n  .event:not(.teaser) .image {\\n    display: none;\\n  }\\n\\n  @media (min-width: 600px) {\\n    .teaser .image {\\n      margin-bottom: 0;\\n    }\\n\\n    .teaser .image {\\n      display: block;\\n      order: -1;\\n      flex-basis: 30%;\\n      padding-right: 2rem;\\n      position: relative;\\n    }\\n\\n    .teaser .image {\\n      margin-bottom: -2rem;\\n    }\\n  }\\n\\n  @media (min-width: 800px) {\\n    .teaser .image {\\n      padding-right: 3rem;\\n    }\\n\\n    .event:not(.teaser) {\\n      flex-wrap: nowrap;\\n      gap: 4rem;\\n    }\\n\\n    .event:not(.teaser) .image {\\n      display: block;\\n      order: -1;\\n      flex-basis: auto;\\n      max-width: 25rem;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .teaser .image {\\n      flex-basis: 32%;\\n      padding-right: 6rem;\\n    }\\n\\n    .event:not(.teaser) {\\n      flex-wrap: nowrap;\\n      gap: 6rem;\\n    }\\n\\n    .teaser .image {\\n      max-width: 21rem;\\n    }\\n  }\\n\\n  .actions {\\n    display: flex;\\n    flex-wrap: wrap;\\n    gap: 0.5rem;\\n    margin: var(--space-sm) 0 0;\\n  }\\n\\n  .event:not(.teaser) .actions {\\n    margin: 0 0 2.5rem;\\n    order: -1;\\n    gap: 0.75rem;\\n  }\\n\\n  @media (min-width: 600px) {\\n    .teaser .actions {\\n      margin-bottom: 0;\\n    }\\n\\n    .event:not(.teaser) .actions {\\n      order: 2;\\n      margin: 2rem 0 1rem;\\n      gap: 1.25rem;\\n    }\\n\\n    .event:not(.teaser) .action {\\n      flex: 0 1 auto;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .event:not(.teaser) .actions {\\n      margin-bottom: 2rem;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AAoDE,kCAAO,CACL,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,QAAQ,CAAE,QAAQ,CAClB,OAAO,CAAE,CAAC,CACV,UAAU,CAAE,MACd,CAEA,mCAAQ,CACN,UAAU,CAAE,CACd,CAEA,iCAAM,CACJ,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAClB,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,kCAAO,CACL,cAAc,CAAE,GAAG,CACnB,SAAS,CAAE,IAAI,CACf,UAAU,CAAE,IACd,CAEA,mCAAQ,CACN,UAAU,CAAE,CACd,CAEA,qBAAO,CAAC,mBAAM,CACZ,UAAU,CAAE,GACd,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,iCAAM,CACJ,UAAU,CAAE,GACd,CACF,CAEA,kCAAO,CACL,QAAQ,CAAE,QAAQ,CAClB,OAAO,CAAE,EACX,CAEA,qBAAO,CAAC,oBAAO,CACb,aAAa,CAAE,IAAI,CACnB,SAAS,CAAE,KAAK,CAChB,KAAK,CAAE,EACT,CAEA,oBAAM,KAAK,OAAO,CAAC,CAAC,oBAAO,CACzB,OAAO,CAAE,IACX,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qBAAO,CAAC,oBAAO,CACb,aAAa,CAAE,CACjB,CAEA,qBAAO,CAAC,oBAAO,CACb,OAAO,CAAE,KAAK,CACd,KAAK,CAAE,EAAE,CACT,UAAU,CAAE,GAAG,CACf,aAAa,CAAE,IAAI,CACnB,QAAQ,CAAE,QACZ,CAEA,qBAAO,CAAC,oBAAO,CACb,aAAa,CAAE,KACjB,CACF,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qBAAO,CAAC,oBAAO,CACb,aAAa,CAAE,IACjB,CAEA,kCAAM,KAAK,OAAO,CAAE,CAClB,SAAS,CAAE,MAAM,CACjB,GAAG,CAAE,IACP,CAEA,oBAAM,KAAK,OAAO,CAAC,CAAC,oBAAO,CACzB,OAAO,CAAE,KAAK,CACd,KAAK,CAAE,EAAE,CACT,UAAU,CAAE,IAAI,CAChB,SAAS,CAAE,KACb,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,qBAAO,CAAC,oBAAO,CACb,UAAU,CAAE,GAAG,CACf,aAAa,CAAE,IACjB,CAEA,kCAAM,KAAK,OAAO,CAAE,CAClB,SAAS,CAAE,MAAM,CACjB,GAAG,CAAE,IACP,CAEA,qBAAO,CAAC,oBAAO,CACb,SAAS,CAAE,KACb,CACF,CAEA,oCAAS,CACP,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,GAAG,CAAE,MAAM,CACX,MAAM,CAAE,IAAI,UAAU,CAAC,CAAC,CAAC,CAAC,CAC5B,CAEA,oBAAM,KAAK,OAAO,CAAC,CAAC,sBAAS,CAC3B,MAAM,CAAE,CAAC,CAAC,CAAC,CAAC,MAAM,CAClB,KAAK,CAAE,EAAE,CACT,GAAG,CAAE,OACP,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qBAAO,CAAC,sBAAS,CACf,aAAa,CAAE,CACjB,CAEA,oBAAM,KAAK,OAAO,CAAC,CAAC,sBAAS,CAC3B,KAAK,CAAE,CAAC,CACR,MAAM,CAAE,IAAI,CAAC,CAAC,CAAC,IAAI,CACnB,GAAG,CAAE,OACP,CAEA,oBAAM,KAAK,OAAO,CAAC,CAAC,qBAAQ,CAC1B,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IACZ,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,oBAAM,KAAK,OAAO,CAAC,CAAC,sBAAS,CAC3B,aAAa,CAAE,IACjB,CACF"}`
};
const Event = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { teaser = false } = $$props;
  let { image = null } = $$props;
  let { label = null } = $$props;
  let { buttons = [] } = $$props;
  let imageAttrs = null;
  if ($$props.teaser === void 0 && $$bindings.teaser && teaser !== void 0) $$bindings.teaser(teaser);
  if ($$props.image === void 0 && $$bindings.image && image !== void 0) $$bindings.image(image);
  if ($$props.label === void 0 && $$bindings.label && label !== void 0) $$bindings.label(label);
  if ($$props.buttons === void 0 && $$bindings.buttons && buttons !== void 0) $$bindings.buttons(buttons);
  $$result.css.add(css);
  {
    if (image?.url) {
      const sources = asImageWidthSrcSet(image, { widths: [400, 600, 900] });
      imageAttrs = {
        srcset: sources?.srcset,
        alt: image.alt || "",
        sizes: "(min-width: 600px) 25vw, 50vw",
        src: sources?.src,
        ...image.dimensions
      };
    }
  }
  return `<div class="${["event svelte-pjf9wx", teaser ? "teaser" : ""].join(" ").trim()}"><div class="body svelte-pjf9wx">${label ? `<span class="u-textLabel">${escape(label)}</span>` : ``} ${validate_component(Html, "Html").$$render(
    $$result,
    {
      size: "large",
      class: label ? "u-nudgeMd" : ""
    },
    {},
    {
      default: () => {
        return `${slots.default ? slots.default({}) : ``}`;
      }
    }
  )} ${buttons?.length ? `<div class="actions svelte-pjf9wx">${each(buttons, ({ text, onclick, ...attrs }) => {
    return `<span class="action svelte-pjf9wx">${validate_component(Button, "Button").$$render($$result, Object.assign({}, attrs), {}, {
      default: () => {
        return `${escape(text)}`;
      }
    })} </span>`;
  })}</div>` : ``}</div> <div class="image svelte-pjf9wx">${validate_component(Framed, "Framed").$$render($$result, Object.assign({}, { size: "flexible" }, imageAttrs), {}, {})}</div> </div>`;
});
export {
  Event as E,
  track as t
};
