import { c as create_ssr_component, q as compute_rest_props, g as spread, h as escape_attribute_value, d as escape, i as escape_object, v as validate_component } from "./ssr.js";
import { S as Symbol$1 } from "./colors.js";
import { asHTML, Element, asLink } from "@prismicio/helpers";
import { r as resolve } from "./prismic.js";
const void_element_names = /^(?:area|base|br|col|command|embed|hr|img|input|keygen|link|meta|param|source|track|wbr)$/;
function is_void(name) {
  return void_element_names.test(name) || name.toLowerCase() === "!doctype";
}
const css$1 = {
  code: ".button.svelte-13vancx{display:inline-flex;align-items:center;padding:0 1rem 0.2rem;border:var(--border-width) solid rgb(var(--document-color));position:relative;font-size:1rem;color:rgb(var(--document-color));background:transparent;font-weight:600;white-space:nowrap;user-select:none;text-align:center;font-family:var(--heading-font-family);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing);border-radius:var(--border-radius);height:3rem;cursor:pointer}.button.svelte-13vancx::first-letter{text-transform:capitalize;user-select:none}@media(min-width: 1000px){.button.svelte-13vancx:not(.small){font-size:1.125rem}}.small.svelte-13vancx{height:2.5rem;padding:0 0.75rem}.button[disabled].svelte-13vancx,.disabled.svelte-13vancx{cursor:not-allowed;opacity:0.3}.primary.svelte-13vancx{background:rgb(var(--document-color));color:#fff}.secondary.svelte-13vancx,.secondary.svelte-13vancx:hover,.secondary.svelte-13vancx:active{color:currentcolor !important;background-color:transparent !important;border-color:transparent !important}.cover.svelte-13vancx{position:static}.cover.svelte-13vancx::before{content:'';width:100%;height:100%;position:absolute;left:0;top:0}.icon.svelte-13vancx{display:inline-block;margin:0.25em 0.4em 0 -0.1em}@media(max-width: 349px){.icon.svelte-13vancx{display:none}}",
  map: `{"version":3,"file":"Button.svelte","sources":["Button.svelte"],"sourcesContent":["<script>\\n  import Symbol from './Symbol.svelte'\\n\\n  export let primary = false\\n  export let secondary = false\\n  export let disabled = false\\n  export let cover = false\\n\\n  /** @type {null|'small'} */\\n  export let size = null\\n\\n  /** @type {string?} */\\n  export let href = null\\n\\n  /** @type {string?} */\\n  export let icon = null\\n\\n  $: ({ class: _class, ...attrs } = $$restProps)\\n<\/script>\\n\\n<svelte:element\\n  this={href ? 'a' : 'button'}\\n  role={href ? 'link' : 'button'}\\n  on:click\\n  class=\\"button {_class || ''}\\"\\n  class:primary\\n  class:secondary\\n  class:disabled\\n  class:cover\\n  class:small={size === 'small'}\\n  {href}\\n  {...attrs}>\\n  {#if icon}\\n    <span class=\\"icon\\"><Symbol name={icon} /></span>\\n  {/if}\\n  <slot />\\n</svelte:element>\\n\\n<style>\\n  .button {\\n    display: inline-flex;\\n    align-items: center;\\n    padding: 0 1rem 0.2rem;\\n    border: var(--border-width) solid rgb(var(--document-color));\\n    position: relative;\\n    font-size: 1rem;\\n    color: rgb(var(--document-color));\\n    background: transparent;\\n    font-weight: 600;\\n    white-space: nowrap;\\n    user-select: none;\\n    text-align: center;\\n    font-family: var(--heading-font-family);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n    border-radius: var(--border-radius);\\n    height: 3rem;\\n    cursor: pointer;\\n  }\\n\\n  .button::first-letter {\\n    text-transform: capitalize;\\n    user-select: none;\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .button:not(.small) {\\n      font-size: 1.125rem;\\n    }\\n  }\\n\\n  .small {\\n    height: 2.5rem;\\n    padding: 0 0.75rem;\\n  }\\n\\n  .button[disabled],\\n  .disabled {\\n    cursor: not-allowed;\\n    opacity: 0.3;\\n  }\\n\\n  /**\\n   * Primary button\\n   */\\n\\n  .primary {\\n    background: rgb(var(--document-color));\\n    color: #fff;\\n  }\\n\\n  /**\\n   * Secondary button\\n   */\\n\\n  .secondary,\\n  .secondary:hover,\\n  .secondary:active {\\n    color: currentcolor !important;\\n    background-color: transparent !important;\\n    border-color: transparent !important;\\n  }\\n\\n  /**\\n   * Click cover button\\n   */\\n\\n  .cover {\\n    position: static;\\n  }\\n\\n  .cover::before {\\n    content: '';\\n    width: 100%;\\n    height: 100%;\\n    position: absolute;\\n    left: 0;\\n    top: 0;\\n  }\\n\\n  /**\\n   * Icons\\n   */\\n\\n  .icon {\\n    display: inline-block;\\n    margin: 0.25em 0.4em 0 -0.1em;\\n  }\\n\\n  @media (max-width: 349px) {\\n    .icon {\\n      display: none;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AAuCE,sBAAQ,CACN,OAAO,CAAE,WAAW,CACpB,WAAW,CAAE,MAAM,CACnB,OAAO,CAAE,CAAC,CAAC,IAAI,CAAC,MAAM,CACtB,MAAM,CAAE,IAAI,cAAc,CAAC,CAAC,KAAK,CAAC,IAAI,IAAI,gBAAgB,CAAC,CAAC,CAC5D,QAAQ,CAAE,QAAQ,CAClB,SAAS,CAAE,IAAI,CACf,KAAK,CAAE,IAAI,IAAI,gBAAgB,CAAC,CAAC,CACjC,UAAU,CAAE,WAAW,CACvB,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,MAAM,CACnB,WAAW,CAAE,IAAI,CACjB,UAAU,CAAE,MAAM,CAClB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAAC,CACzC,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,MAAM,CAAE,IAAI,CACZ,MAAM,CAAE,OACV,CAEA,sBAAO,cAAe,CACpB,cAAc,CAAE,UAAU,CAC1B,WAAW,CAAE,IACf,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,sBAAO,KAAK,MAAM,CAAE,CAClB,SAAS,CAAE,QACb,CACF,CAEA,qBAAO,CACL,MAAM,CAAE,MAAM,CACd,OAAO,CAAE,CAAC,CAAC,OACb,CAEA,OAAO,CAAC,QAAQ,gBAAC,CACjB,wBAAU,CACR,MAAM,CAAE,WAAW,CACnB,OAAO,CAAE,GACX,CAMA,uBAAS,CACP,UAAU,CAAE,IAAI,IAAI,gBAAgB,CAAC,CAAC,CACtC,KAAK,CAAE,IACT,CAMA,yBAAU,CACV,yBAAU,MAAM,CAChB,yBAAU,OAAQ,CAChB,KAAK,CAAE,YAAY,CAAC,UAAU,CAC9B,gBAAgB,CAAE,WAAW,CAAC,UAAU,CACxC,YAAY,CAAE,WAAW,CAAC,UAC5B,CAMA,qBAAO,CACL,QAAQ,CAAE,MACZ,CAEA,qBAAM,QAAS,CACb,OAAO,CAAE,EAAE,CACX,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,CACZ,QAAQ,CAAE,QAAQ,CAClB,IAAI,CAAE,CAAC,CACP,GAAG,CAAE,CACP,CAMA,oBAAM,CACJ,OAAO,CAAE,YAAY,CACrB,MAAM,CAAE,MAAM,CAAC,KAAK,CAAC,CAAC,CAAC,MACzB,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,oBAAM,CACJ,OAAO,CAAE,IACX,CACF"}`
};
const Button = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let _class;
  let attrs;
  let $$restProps = compute_rest_props($$props, ["primary", "secondary", "disabled", "cover", "size", "href", "icon"]);
  let { primary = false } = $$props;
  let { secondary = false } = $$props;
  let { disabled = false } = $$props;
  let { cover = false } = $$props;
  let { size = null } = $$props;
  let { href = null } = $$props;
  let { icon = null } = $$props;
  if ($$props.primary === void 0 && $$bindings.primary && primary !== void 0) $$bindings.primary(primary);
  if ($$props.secondary === void 0 && $$bindings.secondary && secondary !== void 0) $$bindings.secondary(secondary);
  if ($$props.disabled === void 0 && $$bindings.disabled && disabled !== void 0) $$bindings.disabled(disabled);
  if ($$props.cover === void 0 && $$bindings.cover && cover !== void 0) $$bindings.cover(cover);
  if ($$props.size === void 0 && $$bindings.size && size !== void 0) $$bindings.size(size);
  if ($$props.href === void 0 && $$bindings.href && href !== void 0) $$bindings.href(href);
  if ($$props.icon === void 0 && $$bindings.icon && icon !== void 0) $$bindings.icon(icon);
  $$result.css.add(css$1);
  ({ class: _class, ...attrs } = $$restProps);
  return `${((tag) => {
    return tag ? `<${href ? "a" : "button"}${spread(
      [
        {
          role: escape_attribute_value(href ? "link" : "button")
        },
        {
          class: "button " + escape(_class || "", true)
        },
        { href: escape_attribute_value(href) },
        escape_object(attrs)
      ],
      {
        classes: (primary ? "primary" : "") + " " + (secondary ? "secondary" : "") + " " + (disabled ? "disabled" : "") + " " + (cover ? "cover" : "") + " " + (size === "small" ? "small" : "") + " svelte-13vancx"
      }
    )}>${is_void(tag) ? "" : `${icon ? `<span class="icon svelte-13vancx">${validate_component(Symbol$1, "Symbol").$$render($$result, { name: icon }, {}, {})}</span>` : ``} ${slots.default ? slots.default({}) : ``} `}${is_void(tag) ? "" : `</${tag}>`}` : "";
  })(href ? "a" : "button")}`;
});
const RichText = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let html;
  let isEmpty;
  let { content = [] } = $$props;
  function serialize(type, element, content2, children) {
    switch (type) {
      case Element.heading1:
        return `<h1>${children}</h1>`;
      case Element.heading2:
        return `<h2>${children}</h2>`;
      case Element.heading3:
        return `<h3>${children}</h3>`;
      case Element.heading4:
        return `<h4>${children}</h4>`;
      case Element.heading5:
        return `<h5>${children}</h5>`;
      case Element.heading6:
        return `<h6>${children}</h6>`;
      case Element.paragraph:
        return `<p>${children}</p>`;
      case Element.preformatted:
        return `<pre>${children}</pre>`;
      case Element.strong:
        return `<strong>${children}</strong>`;
      case Element.em:
        return `<em>${children}</em>`;
      case Element.listItem:
      case Element.oListItem:
        return `<li>${children}</li>`;
      case Element.list:
        return `<ul>${children}</ul>`;
      case Element.oList:
        return `<ol>${children}</ol>`;
      case Element.image:
        return `
          <img
            class="image"
            src="${element.url}"
            alt="${element.alt || ""}"
            width="${element.dimensions.width}"
            height="${element.dimensions.height}" />
        `;
      case Element.embed:
        return element.oembed.html;
      case Element.hyperlink: {
        const props = { href: asLink(element.data, resolve) };
        if (element.data.target && element.data.target === "_blank") {
          props.target = "_blank";
          props.rel = "noopener noreferrer";
        }
        return `<a ${Object.entries(props).map((pair) => pair.join("=")).join(" ")}>${children}</a>`;
      }
      case Element.label:
        return `<span>${children}</span>`;
      case Element.span: {
        let str = content2.toString();
        if (typeof window === "undefined") {
          str = str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
        }
        return str.replace(/\n/g, "<br />");
      }
      default:
        return null;
    }
  }
  if ($$props.content === void 0 && $$bindings.content && content !== void 0) $$bindings.content(content);
  html = asHTML(content, resolve, serialize);
  isEmpty = !html || html === "<p></p>";
  return `${isEmpty ? `${slots.default ? slots.default({}) : ``}` : `<!-- HTML_TAG_START -->${html}<!-- HTML_TAG_END -->`}`;
});
const css = {
  code: ".framed.svelte-p3dl7s.svelte-p3dl7s{flex:0 1 auto;padding:0 0 var(--distance) var(--distance);position:relative;--distance:0.7rem}.framed.svelte-p3dl7s.svelte-p3dl7s::before{content:'';width:calc(100% - var(--distance));height:calc(100% - var(--distance));position:absolute;left:0;top:var(--distance);z-index:-1;background-color:rgb(var(--theme-color));border-radius:var(--border-radius)}.flexible.svelte-p3dl7s.svelte-p3dl7s{--distance:1.4rem}@media(min-width: 800px){.framed.svelte-p3dl7s.svelte-p3dl7s:not(.small){--distance:1.4rem}}@media(min-width: 1000px){.framed.svelte-p3dl7s.svelte-p3dl7s:not(.small):not(.flexible):not(.ellipse){--distance:2.3rem}}.image.svelte-p3dl7s.svelte-p3dl7s{width:100%;height:auto;border-radius:var(--border-radius)}.ellipse.svelte-p3dl7s.svelte-p3dl7s{padding:0 0 var(--distance) var(--distance)}.ellipse.svelte-p3dl7s .image.svelte-p3dl7s,.ellipse.svelte-p3dl7s.svelte-p3dl7s::before{overflow:hidden;border-radius:100%}.ellipse.svelte-p3dl7s.svelte-p3dl7s::before{background:linear-gradient(\n      -25deg,\n      rgb(var(--color-pink)) 30%,\n      rgba(var(--color-pink), 0) 85%,\n      transparent\n    )}",
  map: `{"version":3,"file":"Framed.svelte","sources":["Framed.svelte"],"sourcesContent":["<script>\\n  /** @type {('small'|'flexible')?} */\\n  export let size = null\\n\\n  /** @type {'ellipse'|'rectangular'} */\\n  export let format = 'rectangular'\\n<\/script>\\n\\n<div\\n  class=\\"framed\\"\\n  class:small={size === 'small'}\\n  class:flexible={size === 'flexible'}\\n  class:ellipse={format === 'ellipse'}\\n  class:rectangular={format === 'rectangular'}>\\n  <img class=\\"image\\" alt=\\"\\" {...$$restProps} />\\n</div>\\n\\n<style>\\n  .framed {\\n    flex: 0 1 auto;\\n    padding: 0 0 var(--distance) var(--distance);\\n    position: relative;\\n    --distance: 0.7rem;\\n  }\\n\\n  .framed::before {\\n    content: '';\\n    width: calc(100% - var(--distance));\\n    height: calc(100% - var(--distance));\\n    position: absolute;\\n    left: 0;\\n    top: var(--distance);\\n    z-index: -1;\\n    background-color: rgb(var(--theme-color));\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .flexible {\\n    --distance: 1.4rem;\\n  }\\n\\n  @media (min-width: 800px) {\\n    .framed:not(.small) {\\n      --distance: 1.4rem;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .framed:not(.small):not(.flexible):not(.ellipse) {\\n      --distance: 2.3rem;\\n    }\\n  }\\n\\n  .image {\\n    width: 100%;\\n    height: auto;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .ellipse {\\n    padding: 0 0 var(--distance) var(--distance);\\n  }\\n\\n  .ellipse .image,\\n  .ellipse::before {\\n    overflow: hidden;\\n    border-radius: 100%;\\n  }\\n\\n  .ellipse::before {\\n    background: linear-gradient(\\n      -25deg,\\n      rgb(var(--color-pink)) 30%,\\n      rgba(var(--color-pink), 0) 85%,\\n      transparent\\n    );\\n  }\\n</style>\\n"],"names":[],"mappings":"AAkBE,mCAAQ,CACN,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,CACd,OAAO,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,UAAU,CAAC,CAAC,IAAI,UAAU,CAAC,CAC5C,QAAQ,CAAE,QAAQ,CAClB,UAAU,CAAE,MACd,CAEA,mCAAO,QAAS,CACd,OAAO,CAAE,EAAE,CACX,KAAK,CAAE,KAAK,IAAI,CAAC,CAAC,CAAC,IAAI,UAAU,CAAC,CAAC,CACnC,MAAM,CAAE,KAAK,IAAI,CAAC,CAAC,CAAC,IAAI,UAAU,CAAC,CAAC,CACpC,QAAQ,CAAE,QAAQ,CAClB,IAAI,CAAE,CAAC,CACP,GAAG,CAAE,IAAI,UAAU,CAAC,CACpB,OAAO,CAAE,EAAE,CACX,gBAAgB,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CACzC,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,qCAAU,CACR,UAAU,CAAE,MACd,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,mCAAO,KAAK,MAAM,CAAE,CAClB,UAAU,CAAE,MACd,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,mCAAO,KAAK,MAAM,CAAC,KAAK,SAAS,CAAC,KAAK,QAAQ,CAAE,CAC/C,UAAU,CAAE,MACd,CACF,CAEA,kCAAO,CACL,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,CACZ,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,oCAAS,CACP,OAAO,CAAE,CAAC,CAAC,CAAC,CAAC,IAAI,UAAU,CAAC,CAAC,IAAI,UAAU,CAC7C,CAEA,sBAAQ,CAAC,oBAAM,CACf,oCAAQ,QAAS,CACf,QAAQ,CAAE,MAAM,CAChB,aAAa,CAAE,IACjB,CAEA,oCAAQ,QAAS,CACf,UAAU,CAAE;AAChB,MAAM,MAAM,CAAC;AACb,MAAM,IAAI,IAAI,YAAY,CAAC,CAAC,CAAC,GAAG,CAAC;AACjC,MAAM,KAAK,IAAI,YAAY,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,GAAG,CAAC;AACrC,MAAM,WAAW;AACjB,KACE"}`
};
const Framed = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $$restProps = compute_rest_props($$props, ["size", "format"]);
  let { size = null } = $$props;
  let { format = "rectangular" } = $$props;
  if ($$props.size === void 0 && $$bindings.size && size !== void 0) $$bindings.size(size);
  if ($$props.format === void 0 && $$bindings.format && format !== void 0) $$bindings.format(format);
  $$result.css.add(css);
  return `<div class="${[
    "framed svelte-p3dl7s",
    (size === "small" ? "small" : "") + " " + (size === "flexible" ? "flexible" : "") + " " + (format === "ellipse" ? "ellipse" : "") + " " + (format === "rectangular" ? "rectangular" : "")
  ].join(" ").trim()}"><img${spread([{ class: "image" }, { alt: "" }, escape_object($$restProps)], { classes: "svelte-p3dl7s" })}> </div>`;
});
export {
  Button as B,
  Framed as F,
  RichText as R
};
