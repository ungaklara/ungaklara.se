import { c as create_ssr_component, s as subscribe, v as validate_component, b as add_attribute } from "../../chunks/ssr.js";
import { p as page, H as Html } from "../../chunks/Html.js";
import { I as Intro } from "../../chunks/Intro.js";
const css = {
  code: ".pull.svelte-i0cz0z{position:relative}.pull.svelte-i0cz0z .intro{padding-top:10vw;margin:0 0 3rem}img.svelte-i0cz0z{height:auto;width:80%;max-width:25rem;transform:rotate(5deg)}@media(min-width: 1100px){img.svelte-i0cz0z{position:absolute;right:0;top:8rem}}",
  map: `{"version":3,"file":"+error.svelte","sources":["+error.svelte"],"sourcesContent":["<script>\\n  import { page } from '$app/stores'\\n\\n  import Intro from '$lib/Intro.svelte'\\n  import Html from '$lib/Html.svelte'\\n<\/script>\\n\\n<div class=\\"u-container\\">\\n  <div class=\\"pull\\">\\n    <Intro title=\\"Något gick fel :(\\">\\n      <Html size=\\"large\\" slot=\\"text\\">\\n        {#if $page.status === 404}\\n          <p>\\n            Här var det visst tomt. Prova att hitta rätt från <a href=\\"/\\">\\n              startsidan\\n            </a>\\n            eller via menyn här uppe.\\n          </p>\\n        {:else}\\n          <p>\\n            Något blev visst tokigt här. Det kan vara bara tillfälligt, prova\\n            att <a href={$page.url.pathname}>försöka igen</a>\\n            eller gå tillbaka till\\n            <a href=\\"/\\">startsidan</a>\\n          </p>\\n        {/if}\\n      </Html>\\n    </Intro>\\n    <img\\n      class=\\"image\\"\\n      src=\\"https://images.prismic.io/unga-klara/c742ae78a18a094bc57090ba1ccb6851667dca02_img-5715-mindre-sara-p-borgstrom.jpg?auto=compress,format\\"\\n      alt=\\"\\"\\n      width=\\"4319\\"\\n      height=\\"6109\\" />\\n  </div>\\n</div>\\n\\n<style>\\n  .pull {\\n    position: relative;\\n  }\\n\\n  .pull :global(.intro) {\\n    padding-top: 10vw;\\n    margin: 0 0 3rem;\\n  }\\n\\n  img {\\n    height: auto;\\n    width: 80%;\\n    max-width: 25rem;\\n    transform: rotate(5deg);\\n  }\\n\\n  @media (min-width: 1100px) {\\n    img {\\n      position: absolute;\\n      right: 0;\\n      top: 8rem;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AAsCE,mBAAM,CACJ,QAAQ,CAAE,QACZ,CAEA,mBAAK,CAAS,MAAQ,CACpB,WAAW,CAAE,IAAI,CACjB,MAAM,CAAE,CAAC,CAAC,CAAC,CAAC,IACd,CAEA,iBAAI,CACF,MAAM,CAAE,IAAI,CACZ,KAAK,CAAE,GAAG,CACV,SAAS,CAAE,KAAK,CAChB,SAAS,CAAE,OAAO,IAAI,CACxB,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,iBAAI,CACF,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,CAAC,CACR,GAAG,CAAE,IACP,CACF"}`
};
const Error = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  $$result.css.add(css);
  $$unsubscribe_page();
  return `<div class="u-container"><div class="pull svelte-i0cz0z">${validate_component(Intro, "Intro").$$render($$result, { title: "Något gick fel :(" }, {}, {
    text: () => {
      return `${validate_component(Html, "Html").$$render($$result, { size: "large", slot: "text" }, {}, {
        default: () => {
          return `${$page.status === 404 ? `<p data-svelte-h="svelte-5dxwot">Här var det visst tomt. Prova att hitta rätt från <a href="/">startsidan</a>
            eller via menyn här uppe.</p>` : `<p>Något blev visst tokigt här. Det kan vara bara tillfälligt, prova
            att <a${add_attribute("href", $page.url.pathname, 0)}>försöka igen</a>
            eller gå tillbaka till
            <a href="/" data-svelte-h="svelte-qdyey0">startsidan</a></p>`}`;
        }
      })}`;
    }
  })} <img class="image svelte-i0cz0z" src="https://images.prismic.io/unga-klara/c742ae78a18a094bc57090ba1ccb6851667dca02_img-5715-mindre-sara-p-borgstrom.jpg?auto=compress,format" alt="" width="4319" height="6109"></div> </div>`;
});
export {
  Error as default
};
