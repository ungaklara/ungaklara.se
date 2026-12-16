import { g as globals, C as Calendar } from "../../chunks/Calendar.js";
import { c as create_ssr_component, f as add_styles, b as add_attribute, d as escape, v as validate_component, e as each, g as spread, i as escape_object, s as subscribe, j as compute_slots, h as escape_attribute_value, w as add_classes } from "../../chunks/ssr.js";
import { asText } from "@prismicio/client";
import { H as Html, p as page } from "../../chunks/Html.js";
import { B as Button, F as Framed, R as RichText } from "../../chunks/Framed.js";
import { B as Blockquote, E as Embed } from "../../chunks/Embed.js";
import { asImageWidthSrcSet } from "@prismicio/helpers";
import { G as Grid, a as GridCell, C as Card } from "../../chunks/Card.js";
import { r as resolve } from "../../chunks/prismic.js";
import { I as Intro } from "../../chunks/Intro.js";
const css$6 = {
  code: ".school-booking.svelte-1gmlq1.svelte-1gmlq1{display:flex;flex-wrap:wrap;gap:3.5rem}.body.svelte-1gmlq1.svelte-1gmlq1{flex:1 0 26rem}.body.svelte-1gmlq1.svelte-1gmlq1:empty{display:none}.form.svelte-1gmlq1.svelte-1gmlq1{flex:1 1 35rem}.grid.svelte-1gmlq1.svelte-1gmlq1{--cols:1;display:grid;gap:1.5rem;grid-template-columns:repeat(var(--cols), minmax(0, 1fr))}.item.svelte-1gmlq1.svelte-1gmlq1{grid-column:span var(--span, 1);display:flex;flex-direction:column-reverse}.group.svelte-1gmlq1.svelte-1gmlq1{padding:0;border:0;margin-top:3rem}.group.svelte-1gmlq1.svelte-1gmlq1:first-child{margin-top:0}.heading.svelte-1gmlq1.svelte-1gmlq1{display:block;width:100%;margin-bottom:1rem;font-weight:600;font-family:var(--heading-font-family);letter-spacing:var(--heading-letter-spacing);word-spacing:var(--heading-word-spacing);line-height:var(--heading-line-height);font-size:1.5rem}.label.svelte-1gmlq1.svelte-1gmlq1{margin-bottom:0.25rem}.label.svelte-1gmlq1 small.svelte-1gmlq1{font-weight:normal}.field[required].svelte-1gmlq1+.label.svelte-1gmlq1::after{content:'*'}.field.svelte-1gmlq1.svelte-1gmlq1{padding:0.75em 1em;font-size:1rem;line-height:1;border:var(--border-width) solid currentcolor;border-radius:var(--border-radius);resize:none;appearance:none}select.field.svelte-1gmlq1.svelte-1gmlq1{padding-right:1.5rem;background-image:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20height%3D%2224%22%20viewBox%3D%220%20-960%20960%20960%22%20width%3D%2224%22%3E%3Cpath%20d%3D%22M480-358.463%20253.847-584.615%20296-626.768l184%20184%20184-184%2042.153%2042.153L480-358.463Z%22%2F%3E%3C%2Fsvg%3E');background-position:calc(100% - 0.5rem) calc(50% + 0.08rem);background-repeat:no-repeat}.submit.svelte-1gmlq1.svelte-1gmlq1{display:flex;flex-direction:column;align-items:flex-end;margin-top:2rem}.result.svelte-1gmlq1.svelte-1gmlq1{padding:1rem;margin:1.5rem 0;border-radius:var(--border-radius);border:var(--border-width) solid currentcolor}.success.svelte-1gmlq1.svelte-1gmlq1{background-color:rgb(var(--color-green))}.fail.svelte-1gmlq1.svelte-1gmlq1{background-color:rgb(var(--color-pink))}",
  map: `{"version":3,"file":"SchoolBooking.svelte","sources":["SchoolBooking.svelte"],"sourcesContent":["<script>\\n  import Button from '$lib/Button.svelte'\\n\\n  export let school = {}\\n  export let teacher = {}\\n  export let booking = {}\\n\\n  /** @type {{ success: boolean }?}*/\\n  export let result = null\\n<\/script>\\n\\n<div class=\\"school-booking\\">\\n  <div class=\\"body\\">\\n    <slot />\\n  </div>\\n\\n  <div class=\\"form\\">\\n    <fieldset class=\\"group\\">\\n      <legend class=\\"heading\\">Om skolan</legend>\\n      <div class=\\"grid\\" style:--cols=\\"4\\">\\n        <label class=\\"item\\" style:--span=\\"2\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Skolan:Namn\\"\\n            required\\n            bind:value={school.name} />\\n          <span class=\\"label\\">Skolans namn</span>\\n        </label>\\n        <label class=\\"item\\" style:--span=\\"2\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Skolan:Organisationsnummer\\"\\n            required\\n            bind:value={school.orgnumber} />\\n          <span class=\\"label\\">Organisationsnummer</span>\\n        </label>\\n        <label class=\\"item\\" style:--span=\\"2\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Skolan:Postadress\\"\\n            required\\n            bind:value={school.address} />\\n          <span class=\\"label\\">Postadress</span>\\n        </label>\\n        <label class=\\"item\\" style:--span=\\"1\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Skolan:Postnummer\\"\\n            required\\n            bind:value={school.postcode} />\\n          <span class=\\"label\\">Postnummer</span>\\n        </label>\\n        <label class=\\"item\\" style:--span=\\"1\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Skolan:Ort\\"\\n            required\\n            bind:value={school.city} />\\n          <span class=\\"label\\">Ort</span>\\n        </label>\\n      </div>\\n    </fieldset>\\n    <fieldset class=\\"group\\">\\n      <legend class=\\"heading\\">Vem är läraren?</legend>\\n      <div class=\\"grid\\" style:--cols=\\"2\\">\\n        <label class=\\"item\\" style:--span=\\"2\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Läraren:Namn\\"\\n            required\\n            bind:value={teacher.name} />\\n          <span class=\\"label\\">Namn</span>\\n        </label>\\n        <label class=\\"item\\">\\n          <input\\n            type=\\"email\\"\\n            class=\\"field\\"\\n            name=\\"Läraren:E-postadress\\"\\n            required\\n            bind:value={teacher.email} />\\n          <span class=\\"label\\">E-postadress</span>\\n        </label>\\n        <label class=\\"item\\">\\n          <input\\n            type=\\"tel\\"\\n            class=\\"field\\"\\n            name=\\"Läraren:Telefonnummer\\"\\n            required\\n            bind:value={teacher.tel} />\\n          <span class=\\"label\\">Telefonnummer</span>\\n        </label>\\n      </div>\\n    </fieldset>\\n    <fieldset class=\\"group\\">\\n      <legend class=\\"heading\\">Bokning</legend>\\n      <div class=\\"grid\\" style:--cols=\\"2\\">\\n        <label class=\\"item\\" style:--span=\\"2\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Bokning:Föreställning\\"\\n            required\\n            bind:value={booking.show} />\\n          <span class=\\"label\\">Föreställning</span>\\n        </label>\\n        <label class=\\"item\\">\\n          <input\\n            type=\\"date\\"\\n            class=\\"field\\"\\n            name=\\"Bokning:Datum\\"\\n            required\\n            bind:value={booking.date} />\\n          <span class=\\"label\\">Önskat Datum</span>\\n        </label>\\n        <label class=\\"item\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Bokning:Antal\\"\\n            required\\n            bind:value={booking.students} />\\n          <span class=\\"label\\">Antal elever</span>\\n        </label>\\n        <label class=\\"item\\">\\n          <select\\n            class=\\"field\\"\\n            name=\\"Bokning:Skolstadie\\"\\n            required\\n            bind:value={booking.level}>\\n            <option disabled selected={booking.level == null}>Välj en</option>\\n            <option>Förskola</option>\\n            <option>Lågstadie</option>\\n            <option>Mellanstadie</option>\\n            <option>Högstadie</option>\\n            <option>Gymnasium</option>\\n            <option>Folkhögskola</option>\\n            <option>Universitet/högskola</option>\\n          </select>\\n          <span class=\\"label\\">Skolstadie</span>\\n        </label>\\n        <label class=\\"item\\">\\n          <input\\n            type=\\"text\\"\\n            class=\\"field\\"\\n            name=\\"Bokning:Årskurs\\"\\n            required\\n            bind:value={booking.grade} />\\n          <span class=\\"label\\">Årskurs</span>\\n        </label>\\n        <label class=\\"item\\" style:--span=\\"2\\">\\n          <textarea\\n            rows=\\"5\\"\\n            class=\\"field\\"\\n            name=\\"Bokning:Övrigt\\"\\n            bind:value={booking.other} />\\n          <span class=\\"label\\">\\n            Övrig information\\n            <br />\\n            <small>Önskemål, allergier, etc.</small>\\n          </span>\\n        </label>\\n      </div>\\n    </fieldset>\\n\\n    {#if result}\\n      <p\\n        class=\\"result\\"\\n        class:success={result.success}\\n        class:fail={!result.success}>\\n        {#if result.success}\\n          Tack för att du kontaktar oss! Vi återkommer så snart vi kan.\\n        {:else}\\n          Något gick visst fel. Försök gärna igen lite senare.\\n        {/if}\\n      </p>\\n    {/if}\\n\\n    <div class=\\"submit\\">\\n      <Button primary type=\\"submit\\">Skicka</Button>\\n    </div>\\n  </div>\\n</div>\\n\\n<style>\\n  .school-booking {\\n    display: flex;\\n    flex-wrap: wrap;\\n    gap: 3.5rem;\\n  }\\n\\n  .body {\\n    flex: 1 0 26rem;\\n  }\\n\\n  .body:empty {\\n    display: none;\\n  }\\n\\n  .form {\\n    flex: 1 1 35rem;\\n  }\\n\\n  .grid {\\n    --cols: 1;\\n\\n    display: grid;\\n    gap: 1.5rem;\\n    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));\\n  }\\n\\n  .item {\\n    grid-column: span var(--span, 1);\\n    display: flex;\\n    flex-direction: column-reverse;\\n  }\\n\\n  .group {\\n    padding: 0;\\n    border: 0;\\n    margin-top: 3rem;\\n  }\\n\\n  .group:first-child {\\n    margin-top: 0;\\n  }\\n\\n  .heading {\\n    display: block;\\n    width: 100%;\\n    margin-bottom: 1rem;\\n    font-weight: 600;\\n    font-family: var(--heading-font-family);\\n    letter-spacing: var(--heading-letter-spacing);\\n    word-spacing: var(--heading-word-spacing);\\n    line-height: var(--heading-line-height);\\n    font-size: 1.5rem;\\n  }\\n\\n  .label {\\n    margin-bottom: 0.25rem;\\n  }\\n\\n  .label small {\\n    font-weight: normal;\\n  }\\n\\n  .field[required] + .label::after {\\n    content: '*';\\n  }\\n\\n  .field {\\n    padding: 0.75em 1em;\\n    font-size: 1rem;\\n    line-height: 1;\\n    border: var(--border-width) solid currentcolor;\\n    border-radius: var(--border-radius);\\n    resize: none;\\n    appearance: none;\\n  }\\n\\n  select.field {\\n    padding-right: 1.5rem;\\n    background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20height%3D%2224%22%20viewBox%3D%220%20-960%20960%20960%22%20width%3D%2224%22%3E%3Cpath%20d%3D%22M480-358.463%20253.847-584.615%20296-626.768l184%20184%20184-184%2042.153%2042.153L480-358.463Z%22%2F%3E%3C%2Fsvg%3E');\\n    background-position: calc(100% - 0.5rem) calc(50% + 0.08rem);\\n    background-repeat: no-repeat;\\n  }\\n\\n  .submit {\\n    display: flex;\\n    flex-direction: column;\\n    align-items: flex-end;\\n    margin-top: 2rem;\\n  }\\n\\n  .result {\\n    padding: 1rem;\\n    margin: 1.5rem 0;\\n    border-radius: var(--border-radius);\\n    border: var(--border-width) solid currentcolor;\\n  }\\n\\n  .success {\\n    background-color: rgb(var(--color-green));\\n  }\\n\\n  .fail {\\n    background-color: rgb(var(--color-pink));\\n  }\\n</style>\\n"],"names":[],"mappings":"AA8LE,2CAAgB,CACd,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,GAAG,CAAE,MACP,CAEA,iCAAM,CACJ,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,KACZ,CAEA,iCAAK,MAAO,CACV,OAAO,CAAE,IACX,CAEA,iCAAM,CACJ,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,KACZ,CAEA,iCAAM,CACJ,MAAM,CAAE,CAAC,CAET,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,MAAM,CACX,qBAAqB,CAAE,OAAO,IAAI,MAAM,CAAC,CAAC,CAAC,OAAO,CAAC,CAAC,CAAC,GAAG,CAAC,CAC3D,CAEA,iCAAM,CACJ,WAAW,CAAE,IAAI,CAAC,IAAI,MAAM,CAAC,EAAE,CAAC,CAChC,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,cAClB,CAEA,kCAAO,CACL,OAAO,CAAE,CAAC,CACV,MAAM,CAAE,CAAC,CACT,UAAU,CAAE,IACd,CAEA,kCAAM,YAAa,CACjB,UAAU,CAAE,CACd,CAEA,oCAAS,CACP,OAAO,CAAE,KAAK,CACd,KAAK,CAAE,IAAI,CACX,aAAa,CAAE,IAAI,CACnB,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,IAAI,wBAAwB,CAAC,CAC7C,YAAY,CAAE,IAAI,sBAAsB,CAAC,CACzC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,SAAS,CAAE,MACb,CAEA,kCAAO,CACL,aAAa,CAAE,OACjB,CAEA,oBAAM,CAAC,mBAAM,CACX,WAAW,CAAE,MACf,CAEA,MAAM,CAAC,QAAQ,eAAC,CAAG,oBAAM,OAAQ,CAC/B,OAAO,CAAE,GACX,CAEA,kCAAO,CACL,OAAO,CAAE,MAAM,CAAC,GAAG,CACnB,SAAS,CAAE,IAAI,CACf,WAAW,CAAE,CAAC,CACd,MAAM,CAAE,IAAI,cAAc,CAAC,CAAC,KAAK,CAAC,YAAY,CAC9C,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,MAAM,CAAE,IAAI,CACZ,UAAU,CAAE,IACd,CAEA,MAAM,kCAAO,CACX,aAAa,CAAE,MAAM,CACrB,gBAAgB,CAAE,2SAA2S,CAC7T,mBAAmB,CAAE,KAAK,IAAI,CAAC,CAAC,CAAC,MAAM,CAAC,CAAC,KAAK,GAAG,CAAC,CAAC,CAAC,OAAO,CAAC,CAC5D,iBAAiB,CAAE,SACrB,CAEA,mCAAQ,CACN,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,WAAW,CAAE,QAAQ,CACrB,UAAU,CAAE,IACd,CAEA,mCAAQ,CACN,OAAO,CAAE,IAAI,CACb,MAAM,CAAE,MAAM,CAAC,CAAC,CAChB,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,MAAM,CAAE,IAAI,cAAc,CAAC,CAAC,KAAK,CAAC,YACpC,CAEA,oCAAS,CACP,gBAAgB,CAAE,IAAI,IAAI,aAAa,CAAC,CAC1C,CAEA,iCAAM,CACJ,gBAAgB,CAAE,IAAI,IAAI,YAAY,CAAC,CACzC"}`
};
const SchoolBooking = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { school = {} } = $$props;
  let { teacher = {} } = $$props;
  let { booking = {} } = $$props;
  let { result = null } = $$props;
  if ($$props.school === void 0 && $$bindings.school && school !== void 0) $$bindings.school(school);
  if ($$props.teacher === void 0 && $$bindings.teacher && teacher !== void 0) $$bindings.teacher(teacher);
  if ($$props.booking === void 0 && $$bindings.booking && booking !== void 0) $$bindings.booking(booking);
  if ($$props.result === void 0 && $$bindings.result && result !== void 0) $$bindings.result(result);
  $$result.css.add(css$6);
  return `<div class="school-booking svelte-1gmlq1"><div class="body svelte-1gmlq1">${slots.default ? slots.default({}) : ``}</div> <div class="form svelte-1gmlq1"><fieldset class="group svelte-1gmlq1"><legend class="heading svelte-1gmlq1" data-svelte-h="svelte-1q42i0l">Om skolan</legend> <div class="grid svelte-1gmlq1"${add_styles({ "--cols": `4` })}><label class="item svelte-1gmlq1"${add_styles({ "--span": `2` })}><input type="text" class="field svelte-1gmlq1" name="Skolan:Namn" required${add_attribute("value", school.name, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-hk46y4">Skolans namn</span></label> <label class="item svelte-1gmlq1"${add_styles({ "--span": `2` })}><input type="text" class="field svelte-1gmlq1" name="Skolan:Organisationsnummer" required${add_attribute("value", school.orgnumber, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-774tuu">Organisationsnummer</span></label> <label class="item svelte-1gmlq1"${add_styles({ "--span": `2` })}><input type="text" class="field svelte-1gmlq1" name="Skolan:Postadress" required${add_attribute("value", school.address, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-kcohtv">Postadress</span></label> <label class="item svelte-1gmlq1"${add_styles({ "--span": `1` })}><input type="text" class="field svelte-1gmlq1" name="Skolan:Postnummer" required${add_attribute("value", school.postcode, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-17aoy4l">Postnummer</span></label> <label class="item svelte-1gmlq1"${add_styles({ "--span": `1` })}><input type="text" class="field svelte-1gmlq1" name="Skolan:Ort" required${add_attribute("value", school.city, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-m1be5y">Ort</span></label></div></fieldset> <fieldset class="group svelte-1gmlq1"><legend class="heading svelte-1gmlq1" data-svelte-h="svelte-vp8lco">Vem är läraren?</legend> <div class="grid svelte-1gmlq1"${add_styles({ "--cols": `2` })}><label class="item svelte-1gmlq1"${add_styles({ "--span": `2` })}><input type="text" class="field svelte-1gmlq1" name="Läraren:Namn" required${add_attribute("value", teacher.name, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-13enet1">Namn</span></label> <label class="item svelte-1gmlq1"><input type="email" class="field svelte-1gmlq1" name="Läraren:E-postadress" required${add_attribute("value", teacher.email, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-1w2hirh">E-postadress</span></label> <label class="item svelte-1gmlq1"><input type="tel" class="field svelte-1gmlq1" name="Läraren:Telefonnummer" required${add_attribute("value", teacher.tel, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-movqia">Telefonnummer</span></label></div></fieldset> <fieldset class="group svelte-1gmlq1"><legend class="heading svelte-1gmlq1" data-svelte-h="svelte-iooj1l">Bokning</legend> <div class="grid svelte-1gmlq1"${add_styles({ "--cols": `2` })}><label class="item svelte-1gmlq1"${add_styles({ "--span": `2` })}><input type="text" class="field svelte-1gmlq1" name="Bokning:Föreställning" required${add_attribute("value", booking.show, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-oc0f5v">Föreställning</span></label> <label class="item svelte-1gmlq1"><input type="date" class="field svelte-1gmlq1" name="Bokning:Datum" required${add_attribute("value", booking.date, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-1meqmu7">Önskat Datum</span></label> <label class="item svelte-1gmlq1"><input type="text" class="field svelte-1gmlq1" name="Bokning:Antal" required${add_attribute("value", booking.students, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-11a8m1e">Antal elever</span></label> <label class="item svelte-1gmlq1"><select class="field svelte-1gmlq1" name="Bokning:Skolstadie" required><option disabled ${booking.level == null ? "selected" : ""} value="Välj en">Välj en</option><option value="Förskola" data-svelte-h="svelte-sdybma">Förskola</option><option value="Lågstadie" data-svelte-h="svelte-jltc0u">Lågstadie</option><option value="Mellanstadie" data-svelte-h="svelte-1fk9zxt">Mellanstadie</option><option value="Högstadie" data-svelte-h="svelte-1wb27qf">Högstadie</option><option value="Gymnasium" data-svelte-h="svelte-x94k0i">Gymnasium</option><option value="Folkhögskola" data-svelte-h="svelte-3u0qin">Folkhögskola</option><option value="Universitet/högskola" data-svelte-h="svelte-1sdrogw">Universitet/högskola</option></select> <span class="label svelte-1gmlq1" data-svelte-h="svelte-xptm62">Skolstadie</span></label> <label class="item svelte-1gmlq1"><input type="text" class="field svelte-1gmlq1" name="Bokning:Årskurs" required${add_attribute("value", booking.grade, 0)}> <span class="label svelte-1gmlq1" data-svelte-h="svelte-15wr276">Årskurs</span></label> <label class="item svelte-1gmlq1"${add_styles({ "--span": `2` })}><textarea rows="5" class="field svelte-1gmlq1" name="Bokning:Övrigt">${escape(booking.other || "")}</textarea> <span class="label svelte-1gmlq1" data-svelte-h="svelte-1g7pu7f">Övrig information
            <br> <small class="svelte-1gmlq1">Önskemål, allergier, etc.</small></span></label></div></fieldset> ${result ? `<p class="${[
    "result svelte-1gmlq1",
    (result.success ? "success" : "") + " " + (!result.success ? "fail" : "")
  ].join(" ").trim()}">${result.success ? `Tack för att du kontaktar oss! Vi återkommer så snart vi kan.` : `Något gick visst fel. Försök gärna igen lite senare.`}</p>` : ``} <div class="submit svelte-1gmlq1">${validate_component(Button, "Button").$$render($$result, { primary: true, type: "submit" }, {}, {
    default: () => {
      return `Skicka`;
    }
  })}</div></div> </div>`;
});
const css$5 = {
  code: ".instagram.svelte-m3sdsc.svelte-m3sdsc{display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:0.5rem}.post.svelte-m3sdsc a.svelte-m3sdsc{display:block;aspect-ratio:1;background:#fff}.post.svelte-m3sdsc a.svelte-m3sdsc{position:relative;display:block}.post.svelte-m3sdsc.svelte-m3sdsc:nth-child(n + 7){display:none}.image.svelte-m3sdsc.svelte-m3sdsc{width:100%;height:auto;border-radius:var(--border-radius);transition:filter 100ms var(--ease-out)}.post.svelte-m3sdsc a:hover .image.svelte-m3sdsc{filter:brightness(1.1)}@media(min-width: 1000px){.instagram.svelte-m3sdsc.svelte-m3sdsc{grid-template-columns:1fr 1fr 1fr 1fr 1fr;gap:1rem}.post.svelte-m3sdsc.svelte-m3sdsc:nth-child(n){display:block}.post.svelte-m3sdsc.svelte-m3sdsc:nth-child(n + 8){display:none}.post.svelte-m3sdsc.svelte-m3sdsc:nth-child(1){grid-area:1 / 6 / 3 / 4}}",
  map: `{"version":3,"file":"Instagram.svelte","sources":["Instagram.svelte"],"sourcesContent":["<script>\\n  import { asImageWidthSrcSet } from '@prismicio/helpers'\\n  export let posts = []\\n\\n  function image(props) {\\n    if (!props.url) return null\\n    const sources = asImageWidthSrcSet(props, {widths: [150, 600, 900, 1200], ar: '1:1'})\\n    return {\\n      srcset: sources?.srcset,\\n      sizes: '30vw',\\n      alt: props.alt || '',\\n      src: sources?.src,\\n      ...props.dimensions\\n    }\\n  }\\n<\/script>\\n\\n<ul class=\\"instagram\\">\\n  {#each posts as post}\\n    <li class=\\"post\\">\\n      <figure>\\n        <a href={post.link} target=\\"_blank\\" rel=\\"noopener noreferrer\\">\\n          <img class=\\"image\\" alt=\\"\\" {...image(post.image)} />\\n        </a>\\n      </figure>\\n    </li>\\n  {/each}\\n</ul>\\n\\n<style>\\n  .instagram {\\n    display: grid;\\n    grid-template-columns: 1fr 1fr 1fr;\\n    grid-template-rows: 1fr 1fr;\\n    gap: 0.5rem;\\n  }\\n\\n  .post a {\\n    display: block;\\n    aspect-ratio: 1;\\n    background: #fff;\\n  }\\n\\n  .post a {\\n    position: relative;\\n    display: block;\\n  }\\n\\n  .post:nth-child(n + 7) {\\n    display: none;\\n  }\\n\\n  .image {\\n    width: 100%;\\n    height: auto;\\n    border-radius: var(--border-radius);\\n    transition: filter 100ms var(--ease-out);\\n  }\\n\\n  .post a:hover .image {\\n    filter: brightness(1.1);\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .instagram {\\n      grid-template-columns: 1fr 1fr 1fr 1fr 1fr;\\n      gap: 1rem;\\n    }\\n\\n    .post:nth-child(n) {\\n      display: block;\\n    }\\n\\n    .post:nth-child(n + 8) {\\n      display: none;\\n    }\\n\\n    .post:nth-child(1) {\\n      grid-area: 1 / 6 / 3 / 4;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AA8BE,sCAAW,CACT,OAAO,CAAE,IAAI,CACb,qBAAqB,CAAE,GAAG,CAAC,GAAG,CAAC,GAAG,CAClC,kBAAkB,CAAE,GAAG,CAAC,GAAG,CAC3B,GAAG,CAAE,MACP,CAEA,mBAAK,CAAC,eAAE,CACN,OAAO,CAAE,KAAK,CACd,YAAY,CAAE,CAAC,CACf,UAAU,CAAE,IACd,CAEA,mBAAK,CAAC,eAAE,CACN,QAAQ,CAAE,QAAQ,CAClB,OAAO,CAAE,KACX,CAEA,iCAAK,WAAW,KAAK,CAAE,CACrB,OAAO,CAAE,IACX,CAEA,kCAAO,CACL,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,CACZ,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,UAAU,CAAE,MAAM,CAAC,KAAK,CAAC,IAAI,UAAU,CACzC,CAEA,mBAAK,CAAC,CAAC,MAAM,CAAC,oBAAO,CACnB,MAAM,CAAE,WAAW,GAAG,CACxB,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,sCAAW,CACT,qBAAqB,CAAE,GAAG,CAAC,GAAG,CAAC,GAAG,CAAC,GAAG,CAAC,GAAG,CAC1C,GAAG,CAAE,IACP,CAEA,iCAAK,WAAW,CAAC,CAAE,CACjB,OAAO,CAAE,KACX,CAEA,iCAAK,WAAW,KAAK,CAAE,CACrB,OAAO,CAAE,IACX,CAEA,iCAAK,WAAW,CAAC,CAAE,CACjB,SAAS,CAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CACzB,CACF"}`
};
const Instagram = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { posts = [] } = $$props;
  function image(props) {
    if (!props.url) return null;
    const sources = asImageWidthSrcSet(props, { widths: [150, 600, 900, 1200], ar: "1:1" });
    return {
      srcset: sources?.srcset,
      sizes: "30vw",
      alt: props.alt || "",
      src: sources?.src,
      ...props.dimensions
    };
  }
  if ($$props.posts === void 0 && $$bindings.posts && posts !== void 0) $$bindings.posts(posts);
  $$result.css.add(css$5);
  return `<ul class="instagram svelte-m3sdsc">${each(posts, (post) => {
    return `<li class="post svelte-m3sdsc"><figure><a${add_attribute("href", post.link, 0)} target="_blank" rel="noopener noreferrer" class="svelte-m3sdsc"><img${spread([{ class: "image" }, { alt: "" }, escape_object(image(post.image))], { classes: "svelte-m3sdsc" })}> </a></figure> </li>`;
  })} </ul>`;
});
const css$4 = {
  code: ".logo.svelte-g6clnm.svelte-g6clnm{font-size:0;width:100%;font-family:var(--logo-font-family);line-height:1;left:-0.08em;text-transform:lowercase;word-spacing:-0.15em;user-select:none;line-height:0.8}.letter.svelte-g6clnm.svelte-g6clnm{font-size:24vw;font-style:normal;margin-left:-0.04em;display:inline-block}.inview.svelte-g6clnm .letter.svelte-g6clnm{animation:svelte-g6clnm-pop 0ms linear forwards}.logo.svelte-g6clnm.svelte-g6clnm:hover{text-transform:uppercase}.letter.svelte-g6clnm.svelte-g6clnm:first-child{margin-left:-0.06em}.space.svelte-g6clnm.svelte-g6clnm{margin-left:-0.03em;color:transparent}.nudge.svelte-g6clnm.svelte-g6clnm{margin-left:-0.065em}@keyframes svelte-g6clnm-pop{from{text-transform:none}to{text-transform:uppercase}}@media(min-width: 1200px){.logo.svelte-g6clnm.svelte-g6clnm{white-space:nowrap;text-align:center}.letter.svelte-g6clnm.svelte-g6clnm:first-child{margin-left:-0.09em}.letter.svelte-g6clnm.svelte-g6clnm{font-size:13vw}}@media(min-width: 1300px){.letter.svelte-g6clnm.svelte-g6clnm{font-size:13.3vw}}@media(min-width: 1650px){.letter.svelte-g6clnm.svelte-g6clnm{font-size:14rem}}",
  map: `{"version":3,"file":"Branding.svelte","sources":["Branding.svelte"],"sourcesContent":["<script>\\n  import { intersection } from '$lib/utils/intersection.js'\\n  let inview = false\\n<\/script>\\n\\n<div class=\\"branding\\" class:inview>\\n  <div class=\\"logo\\" use:intersection={() => (inview = true)}>\\n    <i class=\\"letter\\" style=\\"animation-delay: 500ms\\">U</i>\\n    <i class=\\"letter\\" style=\\"animation-delay: 600ms\\">n</i>\\n    <i class=\\"letter\\" style=\\"animation-delay: 700ms\\">g</i>\\n    <i class=\\"letter nudge\\" style=\\"animation-delay: 800ms\\">a</i>\\n    <i class=\\"letter space\\" style=\\"animation-delay: 800ms\\">.</i>\\n    <i class=\\"letter\\" style=\\"animation-delay: 900ms\\">K</i>\\n    <i class=\\"letter\\" style=\\"animation-delay: 1000ms\\">l</i>\\n    <i class=\\"letter\\" style=\\"animation-delay: 1100ms\\">a</i>\\n    <i class=\\"letter nudge\\" style=\\"animation-delay: 1200ms\\">r</i>\\n    <i class=\\"letter nudge\\" style=\\"animation-delay: 1300ms\\">a</i>\\n  </div>\\n</div>\\n\\n<style>\\n  .logo {\\n    font-size: 0;\\n    width: 100%;\\n    font-family: var(--logo-font-family);\\n    line-height: 1;\\n    left: -0.08em;\\n    text-transform: lowercase;\\n    word-spacing: -0.15em;\\n    user-select: none;\\n    line-height: 0.8;\\n  }\\n\\n  .letter {\\n    font-size: 24vw;\\n    font-style: normal;\\n    margin-left: -0.04em;\\n    display: inline-block;\\n  }\\n\\n  .inview .letter {\\n    animation: pop 0ms linear forwards;\\n  }\\n\\n  .logo:hover {\\n    text-transform: uppercase;\\n  }\\n\\n  .letter:first-child {\\n    margin-left: -0.06em;\\n  }\\n\\n  .space {\\n    margin-left: -0.03em;\\n    color: transparent;\\n  }\\n\\n  .nudge {\\n    margin-left: -0.065em;\\n  }\\n\\n  @keyframes pop {\\n    from {\\n      text-transform: none;\\n    }\\n\\n    to {\\n      text-transform: uppercase;\\n    }\\n  }\\n\\n  @media (min-width: 1200px) {\\n    .logo {\\n      white-space: nowrap;\\n      text-align: center;\\n    }\\n\\n    .letter:first-child {\\n      margin-left: -0.09em;\\n    }\\n\\n    .letter {\\n      font-size: 13vw;\\n    }\\n  }\\n\\n  @media (min-width: 1300px) {\\n    .letter {\\n      font-size: 13.3vw;\\n    }\\n  }\\n\\n  @media (min-width: 1650px) {\\n    .letter {\\n      font-size: 14rem;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AAqBE,iCAAM,CACJ,SAAS,CAAE,CAAC,CACZ,KAAK,CAAE,IAAI,CACX,WAAW,CAAE,IAAI,kBAAkB,CAAC,CACpC,WAAW,CAAE,CAAC,CACd,IAAI,CAAE,OAAO,CACb,cAAc,CAAE,SAAS,CACzB,YAAY,CAAE,OAAO,CACrB,WAAW,CAAE,IAAI,CACjB,WAAW,CAAE,GACf,CAEA,mCAAQ,CACN,SAAS,CAAE,IAAI,CACf,UAAU,CAAE,MAAM,CAClB,WAAW,CAAE,OAAO,CACpB,OAAO,CAAE,YACX,CAEA,qBAAO,CAAC,qBAAQ,CACd,SAAS,CAAE,iBAAG,CAAC,GAAG,CAAC,MAAM,CAAC,QAC5B,CAEA,iCAAK,MAAO,CACV,cAAc,CAAE,SAClB,CAEA,mCAAO,YAAa,CAClB,WAAW,CAAE,OACf,CAEA,kCAAO,CACL,WAAW,CAAE,OAAO,CACpB,KAAK,CAAE,WACT,CAEA,kCAAO,CACL,WAAW,CAAE,QACf,CAEA,WAAW,iBAAI,CACb,IAAK,CACH,cAAc,CAAE,IAClB,CAEA,EAAG,CACD,cAAc,CAAE,SAClB,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,iCAAM,CACJ,WAAW,CAAE,MAAM,CACnB,UAAU,CAAE,MACd,CAEA,mCAAO,YAAa,CAClB,WAAW,CAAE,OACf,CAEA,mCAAQ,CACN,SAAS,CAAE,IACb,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,mCAAQ,CACN,SAAS,CAAE,MACb,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,mCAAQ,CACN,SAAS,CAAE,KACb,CACF"}`
};
const Branding = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  $$result.css.add(css$4);
  return `<div class="${["branding svelte-g6clnm", ""].join(" ").trim()}"><div class="logo svelte-g6clnm" data-svelte-h="svelte-vwovth"><i class="letter svelte-g6clnm" style="animation-delay: 500ms">U</i> <i class="letter svelte-g6clnm" style="animation-delay: 600ms">n</i> <i class="letter svelte-g6clnm" style="animation-delay: 700ms">g</i> <i class="letter nudge svelte-g6clnm" style="animation-delay: 800ms">a</i> <i class="letter space svelte-g6clnm" style="animation-delay: 800ms">.</i> <i class="letter svelte-g6clnm" style="animation-delay: 900ms">K</i> <i class="letter svelte-g6clnm" style="animation-delay: 1000ms">l</i> <i class="letter svelte-g6clnm" style="animation-delay: 1100ms">a</i> <i class="letter nudge svelte-g6clnm" style="animation-delay: 1200ms">r</i> <i class="letter nudge svelte-g6clnm" style="animation-delay: 1300ms">a</i></div> </div>`;
});
const css$3 = {
  code: ".byline.svelte-ulnr1u{display:flex;margin-left:-0.2rem}.image.svelte-ulnr1u{max-width:11rem;margin-right:1rem}.body.svelte-ulnr1u{max-width:34rem;text-wrap:balance}@media(min-width: 400px){.byline.svelte-ulnr1u{align-items:center;margin-left:-0.5rem}.body.svelte-ulnr1u{position:relative;top:-0.5rem}.image.svelte-ulnr1u{margin-right:2rem}}@media(min-width: 1000px){.image.svelte-ulnr1u{max-width:15rem;margin-right:3rem}}",
  map: `{"version":3,"file":"Byline.svelte","sources":["Byline.svelte"],"sourcesContent":["<script>\\n  import Html from './Html.svelte'\\n  import Framed from './Framed.svelte'\\n\\n  export let heading = undefined\\n  export let image = {}\\n<\/script>\\n\\n<div class=\\"byline\\">\\n  {#if image}\\n    <figure class=\\"image\\">\\n      <Framed format=\\"ellipse\\" {...image} />\\n    </figure>\\n  {/if}\\n  <div class=\\"body\\">\\n    <Html size=\\"large\\">\\n      <h3 class=\\"u-nudgeMd\\">{heading}</h3>\\n      <slot />\\n    </Html>\\n  </div>\\n</div>\\n\\n<style>\\n  .byline {\\n    display: flex;\\n    margin-left: -0.2rem;\\n  }\\n\\n  .image {\\n    max-width: 11rem;\\n    margin-right: 1rem;\\n  }\\n\\n  .body {\\n    max-width: 34rem;\\n    text-wrap: balance;\\n  }\\n\\n  @media (min-width: 400px) {\\n    .byline {\\n      align-items: center;\\n      margin-left: -0.5rem;\\n    }\\n\\n    .body {\\n      position: relative;\\n      top: -0.5rem;\\n    }\\n\\n    .image {\\n      margin-right: 2rem;\\n    }\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .image {\\n      max-width: 15rem;\\n      margin-right: 3rem;\\n    }\\n  }\\n</style>\\n"],"names":[],"mappings":"AAuBE,qBAAQ,CACN,OAAO,CAAE,IAAI,CACb,WAAW,CAAE,OACf,CAEA,oBAAO,CACL,SAAS,CAAE,KAAK,CAChB,YAAY,CAAE,IAChB,CAEA,mBAAM,CACJ,SAAS,CAAE,KAAK,CAChB,SAAS,CAAE,OACb,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qBAAQ,CACN,WAAW,CAAE,MAAM,CACnB,WAAW,CAAE,OACf,CAEA,mBAAM,CACJ,QAAQ,CAAE,QAAQ,CAClB,GAAG,CAAE,OACP,CAEA,oBAAO,CACL,YAAY,CAAE,IAChB,CACF,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,oBAAO,CACL,SAAS,CAAE,KAAK,CAChB,YAAY,CAAE,IAChB,CACF"}`
};
const Byline = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { heading = void 0 } = $$props;
  let { image = {} } = $$props;
  if ($$props.heading === void 0 && $$bindings.heading && heading !== void 0) $$bindings.heading(heading);
  if ($$props.image === void 0 && $$bindings.image && image !== void 0) $$bindings.image(image);
  $$result.css.add(css$3);
  return `<div class="byline svelte-ulnr1u">${image ? `<figure class="image svelte-ulnr1u">${validate_component(Framed, "Framed").$$render($$result, Object.assign({}, { format: "ellipse" }, image), {}, {})}</figure>` : ``} <div class="body svelte-ulnr1u">${validate_component(Html, "Html").$$render($$result, { size: "large" }, {}, {
    default: () => {
      return `<h3 class="u-nudgeMd">${escape(heading)}</h3> ${slots.default ? slots.default({}) : ``}`;
    }
  })}</div> </div>`;
});
const css$2 = {
  code: ".banner.svelte-1h9hwxv.svelte-1h9hwxv{position:relative;border-radius:var(--border-radius);background:#000}.image.svelte-1h9hwxv.svelte-1h9hwxv{display:block;width:100%;height:auto;border-radius:var(--border-radius)}.main.svelte-1h9hwxv.svelte-1h9hwxv{position:relative}.main.svelte-1h9hwxv.svelte-1h9hwxv{display:flex;flex-wrap:wrap;align-items:center;justify-content:center}.body.svelte-1h9hwxv.svelte-1h9hwxv{background:rgb(var(--theme-color));display:flex;flex-direction:column;color:var(--theme-color-is-dark, #000);justify-content:flex-end;margin-top:-3px}@media(min-width: 700px){.banner.svelte-1h9hwxv.svelte-1h9hwxv{border-radius:0}.main.svelte-1h9hwxv.svelte-1h9hwxv{height:100vh;height:100svh;min-height:23rem}.image.svelte-1h9hwxv.svelte-1h9hwxv{position:absolute;top:0;height:100%;width:100vw;object-fit:cover;object-position:center}.image.svelte-1h9hwxv.svelte-1h9hwxv{border-radius:0}.body.svelte-1h9hwxv.svelte-1h9hwxv{position:absolute;inset:0;color:#fff;background:transparent;z-index:1;padding:var(--document-margin) !important}.body.svelte-1h9hwxv.svelte-1h9hwxv::before,.body.svelte-1h9hwxv.svelte-1h9hwxv::after{content:'';position:absolute;top:0;left:-100vw;width:200vw;height:100%;z-index:-1;background:linear-gradient(0, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0) 45%);border-radius:var(--border-radius)}.body.svelte-1h9hwxv.svelte-1h9hwxv::after{display:none}.top.svelte-1h9hwxv .body.svelte-1h9hwxv::after{transform:rotate(180deg);display:block}body.-graphic-banner .banner.top.svelte-1h9hwxv .body.svelte-1h9hwxv::before,body.-graphic-banner .banner.top.svelte-1h9hwxv .body.svelte-1h9hwxv::after{display:none}body.-graphic-banner .banner.top.svelte-1h9hwxv.svelte-1h9hwxv{background:transparent}body.-graphic-banner .banner.top.svelte-1h9hwxv .body.svelte-1h9hwxv{color:var(--color)}}.body.svelte-1h9hwxv p{text-wrap:balance;max-width:35em}.link.svelte-1h9hwxv.svelte-1h9hwxv{position:absolute;inset:0;z-index:1;display:block;font-size:0;color:transparent}",
  map: `{"version":3,"file":"Banner.svelte","sources":["Banner.svelte"],"sourcesContent":["<script>\\n  import Html from '$lib/Html.svelte'\\n\\n  export let image = null\\n  export let title = undefined\\n  export let link = undefined\\n  export let tag = undefined\\n  export let desc = undefined\\n  export let top = false\\n<\/script>\\n\\n<div class=\\"banner\\" class:top>\\n  <div class=\\"main\\">\\n    <img alt=\\"\\" {...image || {}} class=\\"image\\" />\\n    {#if title || desc || tag}\\n      <div class=\\"body u-paddedBox\\">\\n        {#if tag}\\n          <span class=\\"u-textLabel\\">{tag}</span>\\n        {/if}\\n        <Html size=\\"large\\">\\n          {#if title}\\n            <h1>{title}</h1>\\n          {/if}\\n          {#if desc}\\n            <p>{desc}</p>\\n          {/if}\\n        </Html>\\n      </div>\\n    {/if}\\n    {#if link}\\n      <a class=\\"link\\" href={link}>Läs mer</a>\\n    {/if}\\n  </div>\\n</div>\\n\\n<style>\\n  .banner {\\n    position: relative;\\n    border-radius: var(--border-radius);\\n    background: #000;\\n  }\\n\\n  .image {\\n    display: block;\\n    width: 100%;\\n    height: auto;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .main {\\n    position: relative;\\n  }\\n\\n  .main {\\n    display: flex;\\n    flex-wrap: wrap;\\n    align-items: center;\\n    justify-content: center;\\n  }\\n\\n  .body {\\n    background: rgb(var(--theme-color));\\n    display: flex;\\n    flex-direction: column;\\n    color: var(--theme-color-is-dark, #000);\\n    justify-content: flex-end;\\n    margin-top: -3px;\\n  }\\n\\n  @media (min-width: 700px) {\\n    .banner {\\n      border-radius: 0;\\n    }\\n\\n    .main {\\n      height: 100vh;\\n      height: 100svh;\\n      min-height: 23rem;\\n    }\\n\\n    .image {\\n      position: absolute;\\n      top: 0;\\n      height: 100%;\\n      width: 100vw;\\n      object-fit: cover;\\n      object-position: center;\\n    }\\n\\n    .image {\\n      border-radius: 0;\\n    }\\n\\n    .body {\\n      position: absolute;\\n      inset: 0;\\n      color: #fff;\\n      background: transparent;\\n      z-index: 1;\\n      padding: var(--document-margin) !important;\\n    }\\n\\n    .body::before,\\n    .body::after {\\n      content: '';\\n      position: absolute;\\n      top: 0;\\n      left: -100vw;\\n      width: 200vw;\\n      height: 100%;\\n      z-index: -1;\\n      background: linear-gradient(0, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0) 45%);\\n      border-radius: var(--border-radius);\\n    }\\n\\n    .body::after {\\n      display: none;\\n    }\\n\\n    .top .body::after {\\n      transform: rotate(180deg);\\n      display: block;\\n    }\\n\\n    body.-graphic-banner .banner.top .body::before,\\n    body.-graphic-banner .banner.top .body::after {\\n      display: none;\\n    }\\n\\n    :global(body.-graphic-banner) .banner.top {\\n      background: transparent;\\n    }\\n\\n    :global(body.-graphic-banner) .banner.top .body {\\n      color: var(--color);\\n    }\\n  }\\n\\n  .body :global(p) {\\n    text-wrap: balance;\\n    max-width: 35em;\\n  }\\n\\n  .link {\\n    position: absolute;\\n    inset: 0;\\n    z-index: 1;\\n    display: block;\\n    font-size: 0;\\n    color: transparent;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAoCE,qCAAQ,CACN,QAAQ,CAAE,QAAQ,CAClB,aAAa,CAAE,IAAI,eAAe,CAAC,CACnC,UAAU,CAAE,IACd,CAEA,oCAAO,CACL,OAAO,CAAE,KAAK,CACd,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,CACZ,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,mCAAM,CACJ,QAAQ,CAAE,QACZ,CAEA,mCAAM,CACJ,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,WAAW,CAAE,MAAM,CACnB,eAAe,CAAE,MACnB,CAEA,mCAAM,CACJ,UAAU,CAAE,IAAI,IAAI,aAAa,CAAC,CAAC,CACnC,OAAO,CAAE,IAAI,CACb,cAAc,CAAE,MAAM,CACtB,KAAK,CAAE,IAAI,qBAAqB,CAAC,KAAK,CAAC,CACvC,eAAe,CAAE,QAAQ,CACzB,UAAU,CAAE,IACd,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,qCAAQ,CACN,aAAa,CAAE,CACjB,CAEA,mCAAM,CACJ,MAAM,CAAE,KAAK,CACb,MAAM,CAAE,MAAM,CACd,UAAU,CAAE,KACd,CAEA,oCAAO,CACL,QAAQ,CAAE,QAAQ,CAClB,GAAG,CAAE,CAAC,CACN,MAAM,CAAE,IAAI,CACZ,KAAK,CAAE,KAAK,CACZ,UAAU,CAAE,KAAK,CACjB,eAAe,CAAE,MACnB,CAEA,oCAAO,CACL,aAAa,CAAE,CACjB,CAEA,mCAAM,CACJ,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,CAAC,CACR,KAAK,CAAE,IAAI,CACX,UAAU,CAAE,WAAW,CACvB,OAAO,CAAE,CAAC,CACV,OAAO,CAAE,IAAI,iBAAiB,CAAC,CAAC,UAClC,CAEA,mCAAK,QAAQ,CACb,mCAAK,OAAQ,CACX,OAAO,CAAE,EAAE,CACX,QAAQ,CAAE,QAAQ,CAClB,GAAG,CAAE,CAAC,CACN,IAAI,CAAE,MAAM,CACZ,KAAK,CAAE,KAAK,CACZ,MAAM,CAAE,IAAI,CACZ,OAAO,CAAE,EAAE,CACX,UAAU,CAAE,gBAAgB,CAAC,CAAC,CAAC,KAAK,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,GAAG,CAAC,CAAC,CAAC,KAAK,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,GAAG,CAAC,CACxE,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,mCAAK,OAAQ,CACX,OAAO,CAAE,IACX,CAEA,mBAAI,CAAC,oBAAK,OAAQ,CAChB,SAAS,CAAE,OAAO,MAAM,CAAC,CACzB,OAAO,CAAE,KACX,CAEA,IAAI,gBAAgB,CAAC,OAAO,mBAAI,CAAC,oBAAK,QAAQ,CAC9C,IAAI,gBAAgB,CAAC,OAAO,mBAAI,CAAC,oBAAK,OAAQ,CAC5C,OAAO,CAAE,IACX,CAEQ,oBAAqB,CAAC,OAAO,kCAAK,CACxC,UAAU,CAAE,WACd,CAEQ,oBAAqB,CAAC,OAAO,mBAAI,CAAC,oBAAM,CAC9C,KAAK,CAAE,IAAI,OAAO,CACpB,CACF,CAEA,oBAAK,CAAS,CAAG,CACf,SAAS,CAAE,OAAO,CAClB,SAAS,CAAE,IACb,CAEA,mCAAM,CACJ,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,CAAC,CACR,OAAO,CAAE,CAAC,CACV,OAAO,CAAE,KAAK,CACd,SAAS,CAAE,CAAC,CACZ,KAAK,CAAE,WACT"}`
};
const Banner = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { image = null } = $$props;
  let { title = void 0 } = $$props;
  let { link = void 0 } = $$props;
  let { tag = void 0 } = $$props;
  let { desc = void 0 } = $$props;
  let { top = false } = $$props;
  if ($$props.image === void 0 && $$bindings.image && image !== void 0) $$bindings.image(image);
  if ($$props.title === void 0 && $$bindings.title && title !== void 0) $$bindings.title(title);
  if ($$props.link === void 0 && $$bindings.link && link !== void 0) $$bindings.link(link);
  if ($$props.tag === void 0 && $$bindings.tag && tag !== void 0) $$bindings.tag(tag);
  if ($$props.desc === void 0 && $$bindings.desc && desc !== void 0) $$bindings.desc(desc);
  if ($$props.top === void 0 && $$bindings.top && top !== void 0) $$bindings.top(top);
  $$result.css.add(css$2);
  return `<div class="${["banner svelte-1h9hwxv", top ? "top" : ""].join(" ").trim()}"><div class="main svelte-1h9hwxv"><img${spread([{ alt: "" }, escape_object(image || {}), { class: "image" }], { classes: "svelte-1h9hwxv" })}> ${title || desc || tag ? `<div class="body u-paddedBox svelte-1h9hwxv">${tag ? `<span class="u-textLabel">${escape(tag)}</span>` : ``} ${validate_component(Html, "Html").$$render($$result, { size: "large" }, {}, {
    default: () => {
      return `${title ? `<h1>${escape(title)}</h1>` : ``} ${desc ? `<p>${escape(desc)}</p>` : ``}`;
    }
  })}</div>` : ``} ${link ? `<a class="link svelte-1h9hwxv"${add_attribute("href", link, 0)}>Läs mer</a>` : ``}</div> </div>`;
});
const css$1 = {
  code: ".signup.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{display:grid;gap:2rem}@media(min-width: 1000px){.signup.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{grid-template-columns:1fr 1fr;align-items:center;justify-items:end;gap:3rem}.main.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{margin-top:-2rem}}.form.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{position:relative;border-radius:0.25rem;border:var(--border-width) solid;background:rgb(var(--color-yellow));width:100%;max-width:40rem}.form.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9::before{content:'';display:block;width:94%;height:100%;position:absolute;left:3%;bottom:-0.75rem;z-index:-1;background:black;border-radius:var(--border-radius)}.content.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{padding:0.25rem 1.5rem 1.5rem}.section.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{border-top:var(--border-width) solid}.result.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{padding:2.5rem 0 3rem;max-width:34rem}.header.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{position:relative;padding:0.8rem 1.5rem 1.1rem;font-weight:600;font-family:var(--heading-font-family);line-height:var(--heading-line-height);letter-spacing:-0.025em;font-size:1.25rem;width:100%;text-align:left}.fields.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{display:grid;gap:1rem;padding-bottom:1.25rem}@media(min-width: 500px){.fields.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{grid-template-columns:1fr 1fr}}.label.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{display:block;margin:0 0 0.25rem}.field.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{width:100%;border:var(--border-width) solid;padding:0.76rem;font-size:inherit;border-radius:var(--border-radius)}.field.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9:disabled{opacity:0.3}.field.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9::placeholder{color:inherit;opacity:1}.field.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9:focus{outline:0 !important}@media(min-width: 500px){.field.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{padding:1rem}}.radios.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{display:flex;flex-wrap:wrap;gap:1rem 2rem;margin-bottom:1.25rem}.radio.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{display:flex;flex:0 0 0px;gap:0.5rem;white-space:nowrap;flex-wrap:nowrap;cursor:pointer;width:100%}.radio.svelte-u4x2n9 input.svelte-u4x2n9.svelte-u4x2n9{width:1px;height:1px;opacity:0;position:absolute}.radio.svelte-u4x2n9 span.svelte-u4x2n9.svelte-u4x2n9::before{content:'';display:inline-flex;width:1.25rem;height:1.25rem;border-radius:50%;background:#fff;border:0.25rem solid #fff;box-shadow:0 0 0 var(--border-width) #000;margin-right:0.5rem}.radio.svelte-u4x2n9 input.svelte-u4x2n9:checked+span.svelte-u4x2n9::before{background:black}.swish.svelte-u4x2n9.svelte-u4x2n9.svelte-u4x2n9{padding-bottom:1.25rem}",
  map: `{"version":3,"file":"Signup.svelte","sources":["Signup.svelte"],"sourcesContent":["<script>\\n  import { enhance } from '$app/forms'\\n  import { page } from '$app/stores'\\n\\n  import Button from '$lib/Button.svelte'\\n  import Html from '$lib/Html.svelte'\\n\\n  /** @type {{ success?: boolean, name?: string, email?: string, form: string }?}*/\\n  export let result = null\\n\\n  const id = Math.random().toString(36).slice(2)\\n\\n  $: name = result?.name || ''\\n  $: email = result?.email || ''\\n  $: step = +($page.url.searchParams.get('step') || 1)\\n  $: price = $page.url.searchParams.get('price') === '150' ? 150 : 50\\n\\n  let loading = false\\n\\n  const onsubmit = () => {\\n    loading = true\\n    return ({ update }) => {\\n      loading = false\\n      update()\\n    }\\n  }\\n<\/script>\\n\\n<form\\n  class=\\"signup\\"\\n  method=\\"POST\\"\\n  data-sveltekit-replacestate\\n  data-sveltekit-keepfocus\\n  data-sveltekit-noscroll\\n  use:enhance={onsubmit}>\\n  <input type=\\"hidden\\" name=\\"form\\" value=\\"signup\\" />\\n  {#if $$slots.primary}\\n    <div class=\\"main\\">\\n      <slot name=\\"primary\\" />\\n    </div>\\n  {/if}\\n  {#if result && 'success' in result && result.form === 'signup'}\\n    <div class=\\"result\\">\\n      {#if result.success}\\n        <slot name=\\"success\\">\\n          <Html>\\n            <h3>Tack och välkommen.</h3>\\n            <p>Du kommer höra från oss snart.</p>\\n          </Html>\\n        </slot>\\n      {:else}\\n        <slot name=\\"error\\">\\n          <Html>\\n            <h3>Fel! Något gick tokigt</h3>\\n            <p>\\n              Du får gärna <button\\n                class=\\"link\\"\\n                formmethod=\\"GET\\"\\n                name=\\"step\\"\\n                value=\\"1\\">\\n                försöka igen\\n              </button>\\n            </p>\\n          </Html>\\n        </slot>\\n      {/if}\\n    </div>\\n  {:else}\\n    <div class=\\"form\\">\\n      <div class=\\"progress\\">\\n        <h4 class=\\"header\\">\\n          Bli medlem i <span translate=\\"no\\">Unga Klaras</span>\\n           Vänner\\n        </h4>\\n        <div class=\\"section\\" class:current={step === 1}>\\n          <button\\n            class=\\"header\\"\\n            name=\\"step\\"\\n            value=\\"1\\"\\n            formmethod=\\"GET\\"\\n            formnovalidate>\\n            <h4>1. Din ålder</h4>\\n          </button>\\n          {#if step === 1}\\n            <div class=\\"content\\">\\n              <div class=\\"radios\\">\\n                <label class=\\"radio\\" for=\\"youth-{id}\\">\\n                  <input\\n                    value=\\"50\\"\\n                    type=\\"radio\\"\\n                    name=\\"price\\"\\n                    id=\\"youth-{id}\\"\\n                    checked={price === 50} />\\n                  <span>25 eller yngre (50kr)</span>\\n                </label>\\n                <label class=\\"radio\\" for=\\"adult-{id}\\">\\n                  <input\\n                    value=\\"150\\"\\n                    type=\\"radio\\"\\n                    name=\\"price\\"\\n                    id=\\"adult-{id}\\"\\n                    checked={price === 150} />\\n                  <span>Över 25 (150kr)</span>\\n                </label>\\n              </div>\\n              <Button primary name=\\"step\\" value=\\"2\\" formmethod=\\"GET\\">\\n                Nästa\\n              </Button>\\n            </div>\\n          {/if}\\n        </div>\\n        <div class=\\"section\\" class:current={step === 2}>\\n          <button\\n            class=\\"header\\"\\n            name=\\"step\\"\\n            value=\\"2\\"\\n            formmethod=\\"GET\\"\\n            formnovalidate>\\n            <h4>2. Betala medlemsavgift</h4>\\n          </button>\\n          {#if step === 2}\\n            <div class=\\"content\\">\\n              <div class=\\"swish\\">\\n                <Html>\\n                  <h3>Swisha {price} kr till: 123-330 61 72</h3>\\n                  <p style=\\"margin-top: 0.3em;\\">\\n                    <a\\n                      href=\\"https://app.swish.nu/1/p/sw/?sw=1233306172&amt={price}&cur=SEK&msg=&src=qr\\">\\n                      Starta Swish på denna enhet\\n                    </a>\\n                  </p>\\n                  <p style=\\"max-width: 29em;\\">\\n                    Om du vill att ditt medlemskap förnyas automatiskt varje år,\\n                    gör&nbsp;istället en insättning på <strong class=\\"u-nowrap\\">\\n                      PG 52 93 11-3\\n                    </strong>\\n                    . Märk med ditt namn.\\n                  </p>\\n                </Html>\\n              </div>\\n              <input type=\\"hidden\\" name=\\"price\\" value={price} />\\n              <Button primary name=\\"step\\" value=\\"3\\" formmethod=\\"GET\\">\\n                Klart! Nästa\\n              </Button>\\n            </div>\\n          {/if}\\n        </div>\\n        <div class=\\"section\\" class:current={step === 3}>\\n          <button\\n            class=\\"header\\"\\n            name=\\"step\\"\\n            value=\\"3\\"\\n            formmethod=\\"GET\\"\\n            formnovalidate>\\n            <h4>3. Dina uppgifter</h4>\\n          </button>\\n          {#if step === 3}\\n            <div class=\\"content\\">\\n              <div class=\\"fields\\">\\n                <label for=\\"name-{id}\\">\\n                  <span class=\\"label\\">Ditt namn</span>\\n                  <input\\n                    required\\n                    name=\\"name\\"\\n                    type=\\"text\\"\\n                    class=\\"field\\"\\n                    id=\\"name-{id}\\"\\n                    disabled={loading}\\n                    value={name} />\\n                </label>\\n                <label for=\\"email-{id}\\">\\n                  <span class=\\"label\\">Din e-mailadress</span>\\n                  <input\\n                    required\\n                    type=\\"email\\"\\n                    name=\\"email\\"\\n                    class=\\"field\\"\\n                    id=\\"email-{id}\\"\\n                    disabled={loading}\\n                    value={email} />\\n                </label>\\n              </div>\\n              <input type=\\"hidden\\" name=\\"price\\" value={price} />\\n              <input\\n                type=\\"hidden\\"\\n                name=\\"subscription\\"\\n                value=\\"649015a2dfd03234e0cf730e\\" />\\n              <Button primary formaction=\\"?/signup\\" disabled={loading}>\\n                Skicka in\\n              </Button>\\n            </div>\\n          {/if}\\n        </div>\\n      </div>\\n    </div>\\n  {/if}\\n</form>\\n\\n<style>\\n  .signup {\\n    display: grid;\\n    gap: 2rem;\\n  }\\n\\n  @media (min-width: 1000px) {\\n    .signup {\\n      grid-template-columns: 1fr 1fr;\\n      align-items: center;\\n      justify-items: end;\\n      gap: 3rem;\\n    }\\n\\n    .main {\\n      margin-top: -2rem;\\n    }\\n  }\\n\\n  .form {\\n    position: relative;\\n    border-radius: 0.25rem;\\n    border: var(--border-width) solid;\\n    background: rgb(var(--color-yellow));\\n    width: 100%;\\n    max-width: 40rem;\\n  }\\n\\n  .form::before {\\n    content: '';\\n    display: block;\\n    width: 94%;\\n    height: 100%;\\n    position: absolute;\\n    left: 3%;\\n    bottom: -0.75rem;\\n    z-index: -1;\\n    background: black;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .content {\\n    padding: 0.25rem 1.5rem 1.5rem;\\n  }\\n\\n  .section {\\n    border-top: var(--border-width) solid;\\n  }\\n\\n  .result {\\n    padding: 2.5rem 0 3rem;\\n    max-width: 34rem;\\n  }\\n\\n  .header {\\n    position: relative;\\n    padding: 0.8rem 1.5rem 1.1rem;\\n    font-weight: 600;\\n    font-family: var(--heading-font-family);\\n    line-height: var(--heading-line-height);\\n    letter-spacing: -0.025em;\\n    font-size: 1.25rem;\\n    width: 100%;\\n    text-align: left;\\n  }\\n\\n  .fields {\\n    display: grid;\\n    gap: 1rem;\\n    padding-bottom: 1.25rem;\\n  }\\n\\n  @media (min-width: 500px) {\\n    .fields {\\n      grid-template-columns: 1fr 1fr;\\n    }\\n  }\\n\\n  .label {\\n    display: block;\\n    margin: 0 0 0.25rem;\\n  }\\n\\n  .field {\\n    width: 100%;\\n    border: var(--border-width) solid;\\n    padding: 0.76rem;\\n    font-size: inherit;\\n    border-radius: var(--border-radius);\\n  }\\n\\n  .field:disabled {\\n    opacity: 0.3;\\n  }\\n\\n  .field::placeholder {\\n    color: inherit;\\n    opacity: 1;\\n  }\\n\\n  .field:focus {\\n    outline: 0 !important;\\n  }\\n\\n  @media (min-width: 500px) {\\n    .field {\\n      padding: 1rem;\\n    }\\n  }\\n\\n  .radios {\\n    display: flex;\\n    flex-wrap: wrap;\\n    gap: 1rem 2rem;\\n    margin-bottom: 1.25rem;\\n  }\\n\\n  .radio {\\n    display: flex;\\n    flex: 0 0 0px;\\n    gap: 0.5rem;\\n    white-space: nowrap;\\n    flex-wrap: nowrap;\\n    cursor: pointer;\\n    width: 100%;\\n  }\\n\\n  .radio input {\\n    width: 1px;\\n    height: 1px;\\n    opacity: 0;\\n    position: absolute;\\n  }\\n\\n  .radio span::before {\\n    content: '';\\n    display: inline-flex;\\n    width: 1.25rem;\\n    height: 1.25rem;\\n    border-radius: 50%;\\n    background: #fff;\\n    border: 0.25rem solid #fff;\\n    box-shadow: 0 0 0 var(--border-width) #000;\\n    margin-right: 0.5rem;\\n  }\\n\\n  .radio input:checked + span::before {\\n    background: black;\\n  }\\n\\n  .swish {\\n    padding-bottom: 1.25rem;\\n  }\\n</style>\\n"],"names":[],"mappings":"AAuME,iDAAQ,CACN,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,IACP,CAEA,MAAO,YAAY,MAAM,CAAE,CACzB,iDAAQ,CACN,qBAAqB,CAAE,GAAG,CAAC,GAAG,CAC9B,WAAW,CAAE,MAAM,CACnB,aAAa,CAAE,GAAG,CAClB,GAAG,CAAE,IACP,CAEA,+CAAM,CACJ,UAAU,CAAE,KACd,CACF,CAEA,+CAAM,CACJ,QAAQ,CAAE,QAAQ,CAClB,aAAa,CAAE,OAAO,CACtB,MAAM,CAAE,IAAI,cAAc,CAAC,CAAC,KAAK,CACjC,UAAU,CAAE,IAAI,IAAI,cAAc,CAAC,CAAC,CACpC,KAAK,CAAE,IAAI,CACX,SAAS,CAAE,KACb,CAEA,+CAAK,QAAS,CACZ,OAAO,CAAE,EAAE,CACX,OAAO,CAAE,KAAK,CACd,KAAK,CAAE,GAAG,CACV,MAAM,CAAE,IAAI,CACZ,QAAQ,CAAE,QAAQ,CAClB,IAAI,CAAE,EAAE,CACR,MAAM,CAAE,QAAQ,CAChB,OAAO,CAAE,EAAE,CACX,UAAU,CAAE,KAAK,CACjB,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,kDAAS,CACP,OAAO,CAAE,OAAO,CAAC,MAAM,CAAC,MAC1B,CAEA,kDAAS,CACP,UAAU,CAAE,IAAI,cAAc,CAAC,CAAC,KAClC,CAEA,iDAAQ,CACN,OAAO,CAAE,MAAM,CAAC,CAAC,CAAC,IAAI,CACtB,SAAS,CAAE,KACb,CAEA,iDAAQ,CACN,QAAQ,CAAE,QAAQ,CAClB,OAAO,CAAE,MAAM,CAAC,MAAM,CAAC,MAAM,CAC7B,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,cAAc,CAAE,QAAQ,CACxB,SAAS,CAAE,OAAO,CAClB,KAAK,CAAE,IAAI,CACX,UAAU,CAAE,IACd,CAEA,iDAAQ,CACN,OAAO,CAAE,IAAI,CACb,GAAG,CAAE,IAAI,CACT,cAAc,CAAE,OAClB,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,iDAAQ,CACN,qBAAqB,CAAE,GAAG,CAAC,GAC7B,CACF,CAEA,gDAAO,CACL,OAAO,CAAE,KAAK,CACd,MAAM,CAAE,CAAC,CAAC,CAAC,CAAC,OACd,CAEA,gDAAO,CACL,KAAK,CAAE,IAAI,CACX,MAAM,CAAE,IAAI,cAAc,CAAC,CAAC,KAAK,CACjC,OAAO,CAAE,OAAO,CAChB,SAAS,CAAE,OAAO,CAClB,aAAa,CAAE,IAAI,eAAe,CACpC,CAEA,gDAAM,SAAU,CACd,OAAO,CAAE,GACX,CAEA,gDAAM,aAAc,CAClB,KAAK,CAAE,OAAO,CACd,OAAO,CAAE,CACX,CAEA,gDAAM,MAAO,CACX,OAAO,CAAE,CAAC,CAAC,UACb,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,gDAAO,CACL,OAAO,CAAE,IACX,CACF,CAEA,iDAAQ,CACN,OAAO,CAAE,IAAI,CACb,SAAS,CAAE,IAAI,CACf,GAAG,CAAE,IAAI,CAAC,IAAI,CACd,aAAa,CAAE,OACjB,CAEA,gDAAO,CACL,OAAO,CAAE,IAAI,CACb,IAAI,CAAE,CAAC,CAAC,CAAC,CAAC,GAAG,CACb,GAAG,CAAE,MAAM,CACX,WAAW,CAAE,MAAM,CACnB,SAAS,CAAE,MAAM,CACjB,MAAM,CAAE,OAAO,CACf,KAAK,CAAE,IACT,CAEA,oBAAM,CAAC,iCAAM,CACX,KAAK,CAAE,GAAG,CACV,MAAM,CAAE,GAAG,CACX,OAAO,CAAE,CAAC,CACV,QAAQ,CAAE,QACZ,CAEA,oBAAM,CAAC,gCAAI,QAAS,CAClB,OAAO,CAAE,EAAE,CACX,OAAO,CAAE,WAAW,CACpB,KAAK,CAAE,OAAO,CACd,MAAM,CAAE,OAAO,CACf,aAAa,CAAE,GAAG,CAClB,UAAU,CAAE,IAAI,CAChB,MAAM,CAAE,OAAO,CAAC,KAAK,CAAC,IAAI,CAC1B,UAAU,CAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,IAAI,cAAc,CAAC,CAAC,IAAI,CAC1C,YAAY,CAAE,MAChB,CAEA,oBAAM,CAAC,mBAAK,QAAQ,CAAG,kBAAI,QAAS,CAClC,UAAU,CAAE,KACd,CAEA,gDAAO,CACL,cAAc,CAAE,OAClB"}`
};
const Signup = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let name;
  let email;
  let step;
  let price;
  let $$slots = compute_slots(slots);
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  let { result = null } = $$props;
  const id = Math.random().toString(36).slice(2);
  let loading = false;
  if ($$props.result === void 0 && $$bindings.result && result !== void 0) $$bindings.result(result);
  $$result.css.add(css$1);
  name = result?.name || "";
  email = result?.email || "";
  step = +($page.url.searchParams.get("step") || 1);
  price = $page.url.searchParams.get("price") === "150" ? 150 : 50;
  $$unsubscribe_page();
  return `<form class="signup svelte-u4x2n9" method="POST" data-sveltekit-replacestate data-sveltekit-keepfocus data-sveltekit-noscroll><input type="hidden" name="form" value="signup"> ${$$slots.primary ? `<div class="main svelte-u4x2n9">${slots.primary ? slots.primary({}) : ``}</div>` : ``} ${result && "success" in result && result.form === "signup" ? `<div class="result svelte-u4x2n9">${result.success ? `${slots.success ? slots.success({}) : ` ${validate_component(Html, "Html").$$render($$result, {}, {}, {
    default: () => {
      return `<h3 data-svelte-h="svelte-l0y9c2">Tack och välkommen.</h3> <p data-svelte-h="svelte-vp2mdv">Du kommer höra från oss snart.</p>`;
    }
  })} `}` : `${slots.error ? slots.error({}) : ` ${validate_component(Html, "Html").$$render($$result, {}, {}, {
    default: () => {
      return `<h3 data-svelte-h="svelte-12yuyr">Fel! Något gick tokigt</h3> <p data-svelte-h="svelte-lzopw7">Du får gärna <button class="link" formmethod="GET" name="step" value="1">försöka igen</button></p>`;
    }
  })} `}`}</div>` : `<div class="form svelte-u4x2n9"><div class="progress"><h4 class="header svelte-u4x2n9" data-svelte-h="svelte-v893g1">Bli medlem i <span translate="no">Unga Klaras</span>
           Vänner</h4> <div class="${["section svelte-u4x2n9", step === 1 ? "current" : ""].join(" ").trim()}"><button class="header svelte-u4x2n9" name="step" value="1" formmethod="GET" formnovalidate data-svelte-h="svelte-1h4vo71"><h4>1. Din ålder</h4></button> ${step === 1 ? `<div class="content svelte-u4x2n9"><div class="radios svelte-u4x2n9"><label class="radio svelte-u4x2n9" for="${"youth-" + escape(id, true)}"><input value="50" type="radio" name="price" id="${"youth-" + escape(id, true)}" ${price === 50 ? "checked" : ""} class="svelte-u4x2n9"> <span class="svelte-u4x2n9" data-svelte-h="svelte-76y9gr">25 eller yngre (50kr)</span></label> <label class="radio svelte-u4x2n9" for="${"adult-" + escape(id, true)}"><input value="150" type="radio" name="price" id="${"adult-" + escape(id, true)}" ${price === 150 ? "checked" : ""} class="svelte-u4x2n9"> <span class="svelte-u4x2n9" data-svelte-h="svelte-13qxvkg">Över 25 (150kr)</span></label></div> ${validate_component(Button, "Button").$$render(
    $$result,
    {
      primary: true,
      name: "step",
      value: "2",
      formmethod: "GET"
    },
    {},
    {
      default: () => {
        return `Nästa`;
      }
    }
  )}</div>` : ``}</div> <div class="${["section svelte-u4x2n9", step === 2 ? "current" : ""].join(" ").trim()}"><button class="header svelte-u4x2n9" name="step" value="2" formmethod="GET" formnovalidate data-svelte-h="svelte-1hwtc63"><h4>2. Betala medlemsavgift</h4></button> ${step === 2 ? `<div class="content svelte-u4x2n9"><div class="swish svelte-u4x2n9">${validate_component(Html, "Html").$$render($$result, {}, {}, {
    default: () => {
      return `<h3>Swisha ${escape(price)} kr till: 123-330 61 72</h3> <p style="margin-top: 0.3em;"><a href="${"https://app.swish.nu/1/p/sw/?sw=1233306172&amp;amt=" + escape(price, true) + "&amp;cur=SEK&amp;msg=&amp;src=qr"}">Starta Swish på denna enhet</a></p> <p style="max-width: 29em;" data-svelte-h="svelte-1mll4rs">Om du vill att ditt medlemskap förnyas automatiskt varje år,
                    gör istället en insättning på <strong class="u-nowrap">PG 52 93 11-3</strong>
                    . Märk med ditt namn.</p>`;
    }
  })}</div> <input type="hidden" name="price"${add_attribute("value", price, 0)}> ${validate_component(Button, "Button").$$render(
    $$result,
    {
      primary: true,
      name: "step",
      value: "3",
      formmethod: "GET"
    },
    {},
    {
      default: () => {
        return `Klart! Nästa`;
      }
    }
  )}</div>` : ``}</div> <div class="${["section svelte-u4x2n9", step === 3 ? "current" : ""].join(" ").trim()}"><button class="header svelte-u4x2n9" name="step" value="3" formmethod="GET" formnovalidate data-svelte-h="svelte-1h1d4ak"><h4>3. Dina uppgifter</h4></button> ${step === 3 ? `<div class="content svelte-u4x2n9"><div class="fields svelte-u4x2n9"><label for="${"name-" + escape(id, true)}"><span class="label svelte-u4x2n9" data-svelte-h="svelte-bxqmwm">Ditt namn</span> <input required name="name" type="text" class="field svelte-u4x2n9" id="${"name-" + escape(id, true)}" ${""}${add_attribute("value", name, 0)}></label> <label for="${"email-" + escape(id, true)}"><span class="label svelte-u4x2n9" data-svelte-h="svelte-1l7r1ax">Din e-mailadress</span> <input required type="email" name="email" class="field svelte-u4x2n9" id="${"email-" + escape(id, true)}" ${""}${add_attribute("value", email, 0)}></label></div> <input type="hidden" name="price"${add_attribute("value", price, 0)}> <input type="hidden" name="subscription" value="649015a2dfd03234e0cf730e"> ${validate_component(Button, "Button").$$render(
    $$result,
    {
      primary: true,
      formaction: "?/signup",
      disabled: loading
    },
    {},
    {
      default: () => {
        return `Skicka in`;
      }
    }
  )}</div>` : ``}</div></div></div>`} </form>`;
});
const { Object: Object_1 } = globals;
const css = {
  code: ".slice.svelte-j0z6g1.svelte-j0z6g1{position:relative;margin-top:var(--space-md)}.slice-signup.svelte-j0z6g1.svelte-j0z6g1,.slice-branding.svelte-j0z6g1.svelte-j0z6g1,.slice-pjas_hypebild_.svelte-j0z6g1.svelte-j0z6g1:not(:first-child){margin-top:var(--space-xl)}.slice-branding.svelte-j0z6g1+.svelte-j0z6g1{margin-top:var(--space-xl)}.slice-heading.svelte-j0z6g1+.slice-button.svelte-j0z6g1{margin-top:var(--space-sm)}.slice-text.svelte-j0z6g1+.slice-author.svelte-j0z6g1,.slice-button.svelte-j0z6g1+.slice-author.svelte-j0z6g1{margin-top:var(--space-lg)}header.svelte-j0z6g1+.slice-button.svelte-j0z6g1{margin-top:var(--space-sm)}@media(min-width: 700px){.slice-pjas_hypebild_.svelte-j0z6g1.svelte-j0z6g1:first-child{margin-top:0}.slice-pjas_hypebild_.svelte-j0z6g1.svelte-j0z6g1{margin-left:calc(var(--document-margin) * -1);margin-right:calc(var(--document-margin) * -1)}}.more-dates.svelte-j0z6g1.svelte-j0z6g1{display:none}@media(max-width: 699px){.more-dates.svelte-j0z6g1.svelte-j0z6g1{display:inline-block;margin-top:2rem;text-decoration:underline;text-underline-offset:0.25em;text-decoration-thickness:var(--border-width);font-weight:700}}.intro-image.svelte-j0z6g1.svelte-j0z6g1{display:none}@media(width > 600px){.intro-image.svelte-j0z6g1.svelte-j0z6g1{display:block;position:absolute;width:clamp(9rem, 26vw, 20rem);top:clamp(8rem, 100vh, 10rem);right:var(--document-margin)}}@media(width > 1300px){.intro-image.svelte-j0z6g1.svelte-j0z6g1{right:8rem}}.link.svelte-j0z6g1.svelte-j0z6g1{display:inline-block;font-size:1rem;font-family:var(--heading-font-family);font-weight:600;white-space:nowrap;user-select:none;margin:1rem 0 -1rem}",
  map: `{"version":3,"file":"+page.svelte","sources":["+page.svelte"],"sourcesContent":["<script>\\n  import { asText } from '@prismicio/client'\\n  import { enhance } from '$app/forms'\\n\\n  import { intersection } from '$lib/utils/intersection.js'\\n  import SchoolBooking from '$lib/SchoolBooking.svelte'\\n  import Blockquote from '$lib/Blockquote.svelte'\\n  import Instagram from '$lib/Instagram.svelte'\\n  import RichText from '$lib/RichText.svelte'\\n  import GridCell from '$lib/GridCell.svelte'\\n  import Calendar from '$lib/Calendar.svelte'\\n\\n  import { track } from '$lib/utils/track.js'\\n  import { resolve } from '$lib/prismic.js'\\n  import Branding from '$lib/Branding.svelte'\\n  import Byline from '$lib/Byline.svelte'\\n  import Framed from '$lib/Framed.svelte'\\n  import Banner from '$lib/Banner.svelte'\\n  import Button from '$lib/Button.svelte'\\n  import Signup from '$lib/Signup.svelte'\\n  import Embed from '$lib/Embed.svelte'\\n  import Intro from '$lib/Intro.svelte'\\n  import Html from '$lib/Html.svelte'\\n  import Grid from '$lib/Grid.svelte'\\n  import Card from '$lib/Card.svelte'\\n  import { asImageWidthSrcSet } from '@prismicio/helpers'\\n  // import { json } from '@sveltejs/kit'\\n\\n  export let data\\n  export let form\\n\\n  $: parent = data.page.data.parent\\n  $: parentHref = resolve(parent)\\n\\n  $: slices = data.page.data.body.reduce(function (acc, slice) {\\n    switch (slice.slice_type) {\\n      case 'link_blurb':\\n      case 'file_blurb':\\n      case 'any_blurb': {\\n        const prev = acc.at(-1)\\n        if (prev?.slice_type === '__blurbs') prev.items.push(slice)\\n        else acc.push({ slice_type: '__blurbs', items: [slice] })\\n        return acc\\n      }\\n      default:\\n        return acc.concat(slice)\\n    }\\n  }, [])\\n\\n  const tracker = (event, items) => () => {\\n    track(event, { items: Array.isArray(items) ? items : [items] })\\n  }\\n\\n  function blurbAsItem(slice) {\\n    switch (slice.slice_type) {\\n      case 'link_blurb':\\n        return {\\n          item_id: resolve(slice.primary.link),\\n          item_name: asText(slice.primary.link.data.title),\\n          item_category: 'Intern länk'\\n        }\\n      case 'file_blurb':\\n        return {\\n          item_id: slice.primary.file.url,\\n          item_name: asText(slice.primary.title),\\n          item_category: 'Länk till dokument eller bild'\\n        }\\n      case 'any_blurb':\\n        return {\\n          item_id: resolve(slice.primary.link),\\n          item_name: asText(slice.primary.title),\\n          item_category: 'Extern länk'\\n        }\\n      default:\\n        return null\\n    }\\n  }\\n\\n  function image(props) {\\n    if (!props?.url) return null\\n\\n    const sources = asImageWidthSrcSet(props, {\\n      widths: [200, 400, 600, 900, 1600],\\n      crop: ['focalpoint']\\n    })\\n\\n    return {\\n      srcset: sources?.srcset,\\n      sizes: '(min-width: 600px) 50vw, 100vw',\\n      alt: props.alt || '',\\n      src: sources?.src,\\n      ...props.dimensions\\n    }\\n  }\\n<\/script>\\n\\n<div class=\\"u-container\\">\\n  <div>\\n    {#if !data.page.data.hide_intro}\\n      <header>\\n        <Intro title={asText(data.page.data.title)}>\\n          <span slot=\\"badge\\">\\n            {#if parentHref}\\n              <a href={parentHref}>\\n                ← {parent.data.shortname?.length\\n                  ? asText(parent.data.shortname)\\n                  : asText(parent.data.title)}\\n              </a>\\n            {:else if data.page.data.shortname?.length}\\n              {asText(data.page.data.shortname)}\\n            {/if}\\n          </span>\\n          <RichText slot=\\"text\\" content={data.page.data.description} />\\n        </Intro>\\n        {#if data.page.data.show_image && data.page.data.featured_image}\\n          {@const featured = data.page.data.featured_image}\\n          {@const sources = asImageWidthSrcSet(featured, {\\n            widths: [200, 400, 800],\\n            ar: '278:195'\\n          })}\\n          {@const image = Object.assign(\\n            {\\n              src: sources?.src,\\n              sizes: '15rem',\\n              srcset: sources?.srcset,\\n              alt: featured.alt || ''\\n            },\\n            featured.dimensions\\n          )}\\n          <figure class=\\"intro-image\\">\\n            <Framed format=\\"ellipse\\" {...image} />\\n          </figure>\\n        {/if}\\n      </header>\\n    {/if}\\n\\n    {#each slices as slice, index}\\n      <div class=\\"slice slice-{slice.slice_type}\\">\\n        {#if slice.slice_type === '__blurbs'}\\n          <div\\n            use:intersection={tracker(\\n              'view_item_list',\\n              slice.items.map(blurbAsItem)\\n            )}>\\n            <Grid size={{ md: '1of2', lg: '1of3' }}>\\n              {#each slice.items as item}\\n                {#if item.slice_type === 'link_blurb'}\\n                  {@const href = resolve(item.primary.link)}\\n                  {#if href}\\n                    <GridCell>\\n                      <Card\\n                        on:click={tracker('select_item', blurbAsItem(item))}\\n                        title={asText(item.primary.link.data?.shortname) ||\\n                          asText(item.primary.link.data?.title)}\\n                        image={image(item.primary.link.data?.featured_image)}\\n                        color={item.primary.color ||\\n                          item.primary.link.data?.theme}\\n                        link={{ href, text: item.primary.link.data?.cta }}>\\n                        <RichText\\n                          content={item.primary.link.data?.description} />\\n                      </Card>\\n                    </GridCell>\\n                  {/if}\\n                {/if}\\n\\n                {#if item.slice_type === 'file_blurb'}\\n                  {#if item.primary.file.url}\\n                    <GridCell>\\n                      <Card\\n                        on:click={tracker('select_item', blurbAsItem(item))}\\n                        title={asText(item.primary.title)}\\n                        image={image(item.primary.image)}\\n                        color={item.primary.color}\\n                        link={{ href: item.primary.file.url }}>\\n                        <RichText content={item.primary.text} />\\n                      </Card>\\n                    </GridCell>\\n                  {/if}\\n                {/if}\\n\\n                {#if item.slice_type === 'any_blurb'}\\n                  {@const href = resolve(item.primary.link)}\\n                  {#if href}\\n                    <GridCell>\\n                      <Card\\n                        on:click={tracker('select_item', blurbAsItem(item))}\\n                        title={asText(item.primary.title)}\\n                        image={item.primary ? image(item.primary.image) : null}\\n                        color={item.primary.color}\\n                        link={{ href }}>\\n                        <RichText content={item.primary.text} />\\n                      </Card>\\n                    </GridCell>\\n                  {/if}\\n                {/if}\\n              {/each}\\n            </Grid>\\n          </div>\\n        {/if}\\n\\n        {#if slice.slice_type === 'text'}\\n          {#if asText(slice.primary.text) || slice.items.length}\\n            <div>\\n              {#if slice.primary.text.length}\\n                <Html size=\\"large\\">\\n                  <RichText content={slice.primary.text} />\\n                </Html>\\n              {/if}\\n              {#if slice.items.length}\\n                {@const size =\\n                  slice.items.length > 2\\n                    ? { md: '1of2', lg: '1of3' }\\n                    : { md: '1of2' }}\\n                <Grid {size} class=\\"u-spaceMd\\">\\n                  {#each slice.items as item}\\n                    <GridCell>\\n                      <Html size=\\"large\\">\\n                        <RichText content={item.text} />\\n                      </Html>\\n                    </GridCell>\\n                  {/each}\\n                </Grid>\\n              {/if}\\n            </div>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'heading'}\\n          {@const heading = asText(slice.primary.heading)}\\n          {#if heading}\\n            {#if slice.primary.divider}\\n              <div class=\\"u-divider u-spaceLg\\" />\\n            {/if}\\n            <Html\\n              size=\\"large\\"\\n              class={slice.primary.divider ? 'u-spaceSm' : 'u-spaceLg'}>\\n              <h2>{heading}</h2>\\n              <RichText content={slice.primary.text} />\\n            </Html>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'quote'}\\n          <div class=\\"u-spaceLg\\">\\n            <Blockquote>\\n              <div slot=\\"text\\"><RichText content={slice.primary.text} /></div>\\n              <div slot=\\"cite\\"><RichText content={slice.primary.cite} /></div>\\n            </Blockquote>\\n          </div>\\n        {/if}\\n\\n        {#if slice.slice_type === 'branding'}\\n          <Branding />\\n        {/if}\\n\\n        {#if slice.slice_type === 'image'}\\n          {#if slice.primary.image.url}\\n            {@const sources = asImageWidthSrcSet(slice.primary.image, {\\n              widths: [600, 900, 1600, 3000]\\n            })}\\n            <figure>\\n              <Html\\n                size=\\"large\\"\\n                class={slice.primary.smaller ? '' : 'u-sizeFull'}>\\n                <img\\n                  sizes=\\"100vw\\"\\n                  srcset={sources?.srcset}\\n                  src={sources?.src}\\n                  alt={slice.primary.image.alt || ''}\\n                  {...slice.primary.image.dimensions} />\\n                {#if slice.primary.image.copyright}\\n                  <figcaption>\\n                    <small class=\\"muted\\">{slice.primary.image.copyright}</small>\\n                  </figcaption>\\n                {/if}\\n              </Html>\\n            </figure>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'pjas_hypebild_'}\\n          {#if slice.primary.image.url}\\n            {@const title = asText(slice.primary.name)}\\n            {@const link = resolve(slice.primary.link)}\\n            {@const tag = slice.primary.tag}\\n            {@const desc = slice.primary.desc}\\n            {@const sources = asImageWidthSrcSet(slice.primary.image, {\\n              widths: [600, 900, 1600, 3000],\\n              auto: 'compress'\\n            })}\\n            <Banner\\n              top={index === 0}\\n              {title}\\n              {link}\\n              {tag}\\n              {desc}\\n              image={slice.primary.image.url\\n                ? {\\n                    src: sources?.src,\\n                    sizes: '90vw',\\n                    srcset: sources?.srcset,\\n                    ...slice.primary.image.dimensions\\n                  }\\n                : null} />\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'video'}\\n          {@const items = slice.items.filter((item) => item.video.embed_url)}\\n          {#if slice.primary.video.embed_url}\\n            <Embed content={slice.primary.video} />\\n          {/if}\\n          {#if items.length}\\n            <div class=\\"u-spaceMd u-md-uncontain\\">\\n              <Grid\\n                carousel\\n                size={{ md: \`1of\${items.length - 1 < 3 ? 2 : 3}\` }}>\\n                {#each items as item}\\n                  <GridCell>\\n                    <Embed content={item.video} />\\n                  </GridCell>\\n                {/each}\\n              </Grid>\\n            </div>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'author' || slice.slice_type === 'contact'}\\n          {@const sources = asImageWidthSrcSet(slice.primary.image, {\\n            widths: [200, 400, 800],\\n            ar: '278:195'\\n          })}\\n          <Byline\\n            heading={asText(slice.primary.heading)}\\n            image={slice.primary.image.url\\n              ? Object.assign(\\n                  {\\n                    src: sources?.src,\\n                    sizes: '15rem',\\n                    srcset: sources?.srcset,\\n                    alt: slice.primary.image.alt || ''\\n                  },\\n                  slice.primary.image.dimensions\\n                )\\n              : null}>\\n            <RichText content={slice.primary.text} />\\n          </Byline>\\n        {/if}\\n\\n        {#if slice.slice_type === 'accordion'}\\n          {#each slice.items as item}\\n            {#if item.heading.length && item.text}\\n              <Html size=\\"large\\" class=\\"u-sizeFull\\">\\n                <details>\\n                  <summary><h3>{asText(item.heading)}</h3></summary>\\n                  <RichText content={item.text} />\\n                </details>\\n              </Html>\\n            {/if}\\n          {/each}\\n        {/if}\\n\\n        {#if slice.slice_type === 'team'}\\n          {#if slice.items.length}\\n            <Grid\\n              size={{\\n                lg: '1of4',\\n                md: '1of2',\\n                xs: slice.items.find((item) => item.image.url) ? '1of2' : '1of1'\\n              }}>\\n              {#each slice.items as item}\\n                <GridCell>\\n                  <article>\\n                    <Html>\\n                      {#if item.image.url}\\n                        {@const sources = asImageWidthSrcSet(item.image, {\\n                          widths: [200, 400, 800],\\n                          ar: '7:5'\\n                        })}\\n                        <img\\n                          class=\\"u-sizeFull\\"\\n                          sizes=\\"13em\\"\\n                          srcset={sources?.srcset}\\n                          style=\\"max-width: 13em !important; width: 100%\\"\\n                          alt={item.image.alt || ''}\\n                          src={sources?.src}\\n                          {...item.image.dimensions} />\\n                      {/if}\\n                      <div class=\\"u-nudgeMd\\">\\n                        {#if item.label}\\n                          <strong class=\\"u-textLabel\\">{item.label}</strong>\\n                        {/if}\\n                        <RichText content={item.text} />\\n                      </div>\\n                    </Html>\\n                  </article>\\n                </GridCell>\\n              {/each}\\n            </Grid>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'button'}\\n          {#if slice.primary.text && slice.primary.link}\\n            <Button primary href={resolve(slice.primary.link)}>\\n              {slice.primary.text}\\n            </Button>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'signup'}\\n          <Signup result={form?.signup}>\\n            <div slot=\\"primary\\">\\n              <Html size=\\"large\\">\\n                <h2 class=\\"h1\\">{asText(data.settings.data.signup_heading)}</h2>\\n                <RichText content={data.settings.data.signup_content} />\\n              </Html>\\n            </div>\\n            <div slot=\\"success\\">\\n              <Html>\\n                <RichText content={data.settings.data.signup_success} />\\n              </Html>\\n            </div>\\n          </Signup>\\n        {/if}\\n\\n        {#if slice.slice_type === 'resources'}\\n          {@const heading = asText(slice.primary.heading)}\\n          <hr\\n            style=\\"margin: 2.5rem 0;\\"\\n            use:intersection={tracker(\\n              'view_item_list',\\n              slice.items.map((item) => ({\\n                item_list_name: heading,\\n                item_id: item.file.url,\\n                item_name: item.name,\\n                item_category: 'Pedagogiskt material'\\n              }))\\n            )} />\\n          {#if heading || asText(slice.primary.description)}\\n            <Html>\\n              <h2>{heading}</h2>\\n              <RichText content={slice.primary.description} />\\n            </Html>\\n          {/if}\\n          <Grid\\n            class=\\"u-spaceMd\\"\\n            size={{ sm: '1of2', md: '1of2', lg: '1of3', xl: '1of4' }}>\\n            {#each slice.items as item}\\n              <GridCell>\\n                <Card\\n                  on:click={tracker('select_item', {\\n                    item_list_name: heading,\\n                    item_id: item.file.url,\\n                    item_name: item.name,\\n                    item_category: 'Pedagogiskt material'\\n                  })}\\n                  size=\\"small\\"\\n                  title={item.name}\\n                  image={image(item.image) ||\\n                    image(slice.primary.event?.data?.poster)}\\n                  square\\n                  color={slice.primary.event?.data?.theme}\\n                  link={{ href: item.file.url, text: 'Ladda ner' }} />\\n              </GridCell>\\n            {/each}\\n          </Grid>\\n        {/if}\\n\\n        {#if slice.slice_type === 'school_booking_form'}\\n          {@const hasBody = Boolean(asText(slice.primary.text))}\\n          <form class=\\"u-spaceLg\\" action=\\"?/booking\\" method=\\"POST\\" use:enhance>\\n            <SchoolBooking result={form?.booking}>\\n              {#if hasBody}\\n                <Html>\\n                  <RichText content={slice.primary.text} />\\n                </Html>\\n              {/if}\\n            </SchoolBooking>\\n          </form>\\n        {/if}\\n\\n        {#if slice.slice_type === 'upcoming_shows'}\\n          {@const events = data[slice.id]}\\n          {@const text = asText(slice.primary.text)}\\n          {#if events}\\n            <div class=\\"u-spaceLg\\">\\n              <div class=\\"header\\">\\n                <Html>\\n                  <RichText content={slice.primary.text} />\\n                  <a\\n                    style=\\"position: absolute; top: 0.5rem; right: 0;\\"\\n                    href=\\"/scen/kalendarium\\">\\n                    Hela kalendariet\\n                  </a>\\n                </Html>\\n              </div>\\n              <div class:u-spaceMd={text}>\\n                <Calendar compact {events} limit={6} />\\n              </div>\\n              <a class=\\"more-dates\\" href=\\"/scen/kalendarium\\">Fler speldatum</a>\\n            </div>\\n          {/if}\\n        {/if}\\n\\n        {#if slice.slice_type === 'instagram-bilder'}\\n          {@const posts = slice.items}\\n          {@const text = asText(slice.primary.heading)}\\n          {#if posts}\\n            <div class=\\"u-spaceLg\\">\\n              <Html>\\n                <RichText content={slice.primary.heading} />\\n              </Html>\\n              <div class:u-spaceMd={text}>\\n                <Instagram {posts} />\\n              </div>\\n            </div>\\n          {/if}\\n        {/if}\\n      </div>\\n    {/each}\\n  </div>\\n</div>\\n\\n<style>\\n  .slice {\\n    position: relative;\\n    margin-top: var(--space-md);\\n  }\\n\\n  .slice-signup,\\n  .slice-branding,\\n  .slice-pjas_hypebild_:not(:first-child) {\\n    margin-top: var(--space-xl);\\n  }\\n\\n  .slice-branding + * {\\n    margin-top: var(--space-xl);\\n  }\\n\\n  .slice-heading + .slice-button {\\n    margin-top: var(--space-sm);\\n  }\\n\\n  .slice-text + .slice-author,\\n  .slice-button + .slice-author {\\n    margin-top: var(--space-lg);\\n  }\\n\\n  header + .slice-button {\\n    margin-top: var(--space-sm);\\n  }\\n\\n  @media (min-width: 700px) {\\n    .slice-pjas_hypebild_:first-child {\\n      margin-top: 0;\\n    }\\n\\n    .slice-pjas_hypebild_ {\\n      margin-left: calc(var(--document-margin) * -1);\\n      margin-right: calc(var(--document-margin) * -1);\\n    }\\n  }\\n\\n  .more-dates {\\n    display: none;\\n  }\\n\\n  @media (max-width: 699px) {\\n    .more-dates {\\n      display: inline-block;\\n      margin-top: 2rem;\\n      text-decoration: underline;\\n      text-underline-offset: 0.25em;\\n      text-decoration-thickness: var(--border-width);\\n      font-weight: 700;\\n    }\\n  }\\n\\n  .intro-image {\\n    display: none;\\n  }\\n\\n  @media (width > 600px) {\\n    .intro-image {\\n      display: block;\\n      position: absolute;\\n      width: clamp(9rem, 26vw, 20rem);\\n      top: clamp(8rem, 100vh, 10rem);\\n      right: var(--document-margin);\\n    }\\n  }\\n\\n  @media (width > 1300px) {\\n    .intro-image {\\n      right: 8rem;\\n    }\\n  }\\n\\n  .link {\\n    display: inline-block;\\n    font-size: 1rem;\\n    font-family: var(--heading-font-family);\\n    font-weight: 600;\\n    white-space: nowrap;\\n    user-select: none;\\n    margin: 1rem 0 -1rem;\\n  }\\n</style>\\n"],"names":[],"mappings":"AA6gBE,kCAAO,CACL,QAAQ,CAAE,QAAQ,CAClB,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,yCAAa,CACb,2CAAe,CACf,iDAAqB,KAAK,YAAY,CAAE,CACtC,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,6BAAe,CAAG,cAAE,CAClB,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,4BAAc,CAAG,2BAAc,CAC7B,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,yBAAW,CAAG,2BAAa,CAC3B,2BAAa,CAAG,2BAAc,CAC5B,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,oBAAM,CAAG,2BAAc,CACrB,UAAU,CAAE,IAAI,UAAU,CAC5B,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,iDAAqB,YAAa,CAChC,UAAU,CAAE,CACd,CAEA,iDAAsB,CACpB,WAAW,CAAE,KAAK,IAAI,iBAAiB,CAAC,CAAC,CAAC,CAAC,EAAE,CAAC,CAC9C,YAAY,CAAE,KAAK,IAAI,iBAAiB,CAAC,CAAC,CAAC,CAAC,EAAE,CAChD,CACF,CAEA,uCAAY,CACV,OAAO,CAAE,IACX,CAEA,MAAO,YAAY,KAAK,CAAE,CACxB,uCAAY,CACV,OAAO,CAAE,YAAY,CACrB,UAAU,CAAE,IAAI,CAChB,eAAe,CAAE,SAAS,CAC1B,qBAAqB,CAAE,MAAM,CAC7B,yBAAyB,CAAE,IAAI,cAAc,CAAC,CAC9C,WAAW,CAAE,GACf,CACF,CAEA,wCAAa,CACX,OAAO,CAAE,IACX,CAEA,MAAO,CAAC,KAAK,CAAC,CAAC,CAAC,KAAK,CAAE,CACrB,wCAAa,CACX,OAAO,CAAE,KAAK,CACd,QAAQ,CAAE,QAAQ,CAClB,KAAK,CAAE,MAAM,IAAI,CAAC,CAAC,IAAI,CAAC,CAAC,KAAK,CAAC,CAC/B,GAAG,CAAE,MAAM,IAAI,CAAC,CAAC,KAAK,CAAC,CAAC,KAAK,CAAC,CAC9B,KAAK,CAAE,IAAI,iBAAiB,CAC9B,CACF,CAEA,MAAO,CAAC,KAAK,CAAC,CAAC,CAAC,MAAM,CAAE,CACtB,wCAAa,CACX,KAAK,CAAE,IACT,CACF,CAEA,iCAAM,CACJ,OAAO,CAAE,YAAY,CACrB,SAAS,CAAE,IAAI,CACf,WAAW,CAAE,IAAI,qBAAqB,CAAC,CACvC,WAAW,CAAE,GAAG,CAChB,WAAW,CAAE,MAAM,CACnB,WAAW,CAAE,IAAI,CACjB,MAAM,CAAE,IAAI,CAAC,CAAC,CAAC,KACjB"}`
};
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let parent;
  let parentHref;
  let slices;
  let { data } = $$props;
  let { form } = $$props;
  function image(props) {
    if (!props?.url) return null;
    const sources = asImageWidthSrcSet(props, {
      widths: [200, 400, 600, 900, 1600],
      crop: ["focalpoint"]
    });
    return {
      srcset: sources?.srcset,
      sizes: "(min-width: 600px) 50vw, 100vw",
      alt: props.alt || "",
      src: sources?.src,
      ...props.dimensions
    };
  }
  if ($$props.data === void 0 && $$bindings.data && data !== void 0) $$bindings.data(data);
  if ($$props.form === void 0 && $$bindings.form && form !== void 0) $$bindings.form(form);
  $$result.css.add(css);
  parent = data.page.data.parent;
  parentHref = resolve(parent);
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
  return `<div class="u-container"><div>${!data.page.data.hide_intro ? `<header class="svelte-j0z6g1">${validate_component(Intro, "Intro").$$render($$result, { title: asText(data.page.data.title) }, {}, {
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
      return `<span slot="badge">${parentHref ? `<a${add_attribute("href", parentHref, 0)}>← ${escape(parent.data.shortname?.length ? asText(parent.data.shortname) : asText(parent.data.title))}</a>` : `${data.page.data.shortname?.length ? `${escape(asText(data.page.data.shortname))}` : ``}`}</span>`;
    }
  })} ${data.page.data.show_image && data.page.data.featured_image ? (() => {
    let featured = data.page.data.featured_image, sources = asImageWidthSrcSet(featured, { widths: [200, 400, 800], ar: "278:195" }), image2 = Object.assign(
      {
        src: sources?.src,
        sizes: "15rem",
        srcset: sources?.srcset,
        alt: featured.alt || ""
      },
      featured.dimensions
    );
    return `   <figure class="intro-image svelte-j0z6g1">${validate_component(Framed, "Framed").$$render($$result, Object_1.assign({}, { format: "ellipse" }, image2), {}, {})}</figure>`;
  })() : ``}</header>` : ``} ${each(slices, (slice, index) => {
    return `<div class="${"slice slice-" + escape(slice.slice_type, true) + " svelte-j0z6g1"}">${slice.slice_type === "__blurbs" ? `<div>${validate_component(Grid, "Grid").$$render($$result, { size: { md: "1of2", lg: "1of3" } }, {}, {
      default: () => {
        return `${each(slice.items, (item) => {
          return `${item.slice_type === "link_blurb" ? (() => {
            let href = resolve(item.primary.link);
            return ` ${href ? `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
              default: () => {
                return `${validate_component(Card, "Card").$$render(
                  $$result,
                  {
                    title: asText(item.primary.link.data?.shortname) || asText(item.primary.link.data?.title),
                    image: image(item.primary.link.data?.featured_image),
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
                  image: image(item.primary.image),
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
                    image: item.primary ? image(item.primary.image) : null,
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
    })} </div>` : ``} ${slice.slice_type === "text" ? `${asText(slice.primary.text) || slice.items.length ? `<div>${slice.primary.text.length ? `${validate_component(Html, "Html").$$render($$result, { size: "large" }, {}, {
      default: () => {
        return `${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})} `;
      }
    })}` : ``} ${slice.items.length ? (() => {
      let size = slice.items.length > 2 ? { md: "1of2", lg: "1of3" } : { md: "1of2" };
      return ` ${validate_component(Grid, "Grid").$$render($$result, { size, class: "u-spaceMd" }, {}, {
        default: () => {
          return `${each(slice.items, (item) => {
            return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
              default: () => {
                return `${validate_component(Html, "Html").$$render($$result, { size: "large" }, {}, {
                  default: () => {
                    return `${validate_component(RichText, "RichText").$$render($$result, { content: item.text }, {}, {})} `;
                  }
                })} `;
              }
            })}`;
          })} `;
        }
      })}`;
    })() : ``} </div>` : ``}` : ``} ${slice.slice_type === "heading" ? (() => {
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
    })() : ``} ${slice.slice_type === "quote" ? `<div class="u-spaceLg">${validate_component(Blockquote, "Blockquote").$$render($$result, {}, {}, {
      cite: () => {
        return `<div slot="cite">${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.cite }, {}, {})}</div>`;
      },
      text: () => {
        return `<div slot="text">${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})}</div>`;
      }
    })} </div>` : ``} ${slice.slice_type === "branding" ? `${validate_component(Branding, "Branding").$$render($$result, {}, {}, {})}` : ``} ${slice.slice_type === "image" ? `${slice.primary.image.url ? (() => {
      let sources = asImageWidthSrcSet(slice.primary.image, { widths: [600, 900, 1600, 3e3] });
      return ` <figure>${validate_component(Html, "Html").$$render(
        $$result,
        {
          size: "large",
          class: slice.primary.smaller ? "" : "u-sizeFull"
        },
        {},
        {
          default: () => {
            return `<img${spread(
              [
                { sizes: "100vw" },
                {
                  srcset: escape_attribute_value(sources?.srcset)
                },
                {
                  src: escape_attribute_value(sources?.src)
                },
                {
                  alt: escape_attribute_value(slice.primary.image.alt || "")
                },
                escape_object(slice.primary.image.dimensions)
              ],
              { classes: "svelte-j0z6g1" }
            )}> ${slice.primary.image.copyright ? `<figcaption class="svelte-j0z6g1"><small class="muted">${escape(slice.primary.image.copyright)}</small> </figcaption>` : ``} `;
          }
        }
      )} </figure>`;
    })() : ``}` : ``} ${slice.slice_type === "pjas_hypebild_" ? `${slice.primary.image.url ? (() => {
      let title = asText(slice.primary.name), link = resolve(slice.primary.link), tag = slice.primary.tag, desc = slice.primary.desc, sources = asImageWidthSrcSet(slice.primary.image, {
        widths: [600, 900, 1600, 3e3],
        auto: "compress"
      });
      return `     ${validate_component(Banner, "Banner").$$render(
        $$result,
        {
          top: index === 0,
          title,
          link,
          tag,
          desc,
          image: slice.primary.image.url ? {
            src: sources?.src,
            sizes: "90vw",
            srcset: sources?.srcset,
            ...slice.primary.image.dimensions
          } : null
        },
        {},
        {}
      )}`;
    })() : ``}` : ``} ${slice.slice_type === "video" ? (() => {
      let items = slice.items.filter((item) => item.video.embed_url);
      return ` ${slice.primary.video.embed_url ? `${validate_component(Embed, "Embed").$$render($$result, { content: slice.primary.video }, {}, {})}` : ``} ${items.length ? `<div class="u-spaceMd u-md-uncontain">${validate_component(Grid, "Grid").$$render(
        $$result,
        {
          carousel: true,
          size: { md: `1of${items.length - 1 < 3 ? 2 : 3}` }
        },
        {},
        {
          default: () => {
            return `${each(items, (item) => {
              return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                default: () => {
                  return `${validate_component(Embed, "Embed").$$render($$result, { content: item.video }, {}, {})} `;
                }
              })}`;
            })} `;
          }
        }
      )} </div>` : ``}`;
    })() : ``} ${slice.slice_type === "author" || slice.slice_type === "contact" ? (() => {
      let sources = asImageWidthSrcSet(slice.primary.image, { widths: [200, 400, 800], ar: "278:195" });
      return ` ${validate_component(Byline, "Byline").$$render(
        $$result,
        {
          heading: asText(slice.primary.heading),
          image: slice.primary.image.url ? Object.assign(
            {
              src: sources?.src,
              sizes: "15rem",
              srcset: sources?.srcset,
              alt: slice.primary.image.alt || ""
            },
            slice.primary.image.dimensions
          ) : null
        },
        {},
        {
          default: () => {
            return `${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})} `;
          }
        }
      )}`;
    })() : ``} ${slice.slice_type === "accordion" ? `${each(slice.items, (item) => {
      return `${item.heading.length && item.text ? `${validate_component(Html, "Html").$$render($$result, { size: "large", class: "u-sizeFull" }, {}, {
        default: () => {
          return `<details><summary><h3>${escape(asText(item.heading))}</h3></summary> ${validate_component(RichText, "RichText").$$render($$result, { content: item.text }, {}, {})}</details> `;
        }
      })}` : ``}`;
    })}` : ``} ${slice.slice_type === "team" ? `${slice.items.length ? `${validate_component(Grid, "Grid").$$render(
      $$result,
      {
        size: {
          lg: "1of4",
          md: "1of2",
          xs: slice.items.find((item) => item.image.url) ? "1of2" : "1of1"
        }
      },
      {},
      {
        default: () => {
          return `${each(slice.items, (item) => {
            return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
              default: () => {
                return `<article>${validate_component(Html, "Html").$$render($$result, {}, {}, {
                  default: () => {
                    return `${item.image.url ? (() => {
                      let sources = asImageWidthSrcSet(item.image, { widths: [200, 400, 800], ar: "7:5" });
                      return ` <img${spread(
                        [
                          { class: "u-sizeFull" },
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
                        { classes: "svelte-j0z6g1" }
                      )}>`;
                    })() : ``} <div class="u-nudgeMd svelte-j0z6g1">${item.label ? `<strong class="u-textLabel">${escape(item.label)}</strong>` : ``} ${validate_component(RichText, "RichText").$$render($$result, { content: item.text }, {}, {})}</div> `;
                  }
                })}</article> `;
              }
            })}`;
          })} `;
        }
      }
    )}` : ``}` : ``} ${slice.slice_type === "button" ? `${slice.primary.text && slice.primary.link ? `${validate_component(Button, "Button").$$render(
      $$result,
      {
        primary: true,
        href: resolve(slice.primary.link)
      },
      {},
      {
        default: () => {
          return `${escape(slice.primary.text)} `;
        }
      }
    )}` : ``}` : ``} ${slice.slice_type === "signup" ? `${validate_component(Signup, "Signup").$$render($$result, { result: form?.signup }, {}, {
      success: () => {
        return `<div slot="success">${validate_component(Html, "Html").$$render($$result, {}, {}, {
          default: () => {
            return `${validate_component(RichText, "RichText").$$render(
              $$result,
              {
                content: data.settings.data.signup_success
              },
              {},
              {}
            )} `;
          }
        })} </div>`;
      },
      primary: () => {
        return `<div slot="primary">${validate_component(Html, "Html").$$render($$result, { size: "large" }, {}, {
          default: () => {
            return `<h2 class="h1">${escape(asText(data.settings.data.signup_heading))}</h2> ${validate_component(RichText, "RichText").$$render(
              $$result,
              {
                content: data.settings.data.signup_content
              },
              {},
              {}
            )} `;
          }
        })} </div>`;
      }
    })}` : ``} ${slice.slice_type === "resources" ? (() => {
      let heading = asText(slice.primary.heading);
      return ` <hr style="margin: 2.5rem 0;"> ${heading || asText(slice.primary.description) ? `${validate_component(Html, "Html").$$render($$result, {}, {}, {
        default: () => {
          return `<h2>${escape(heading)}</h2> ${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.description }, {}, {})} `;
        }
      })}` : ``} ${validate_component(Grid, "Grid").$$render(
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
            return `${each(slice.items, (item) => {
              return `${validate_component(GridCell, "GridCell").$$render($$result, {}, {}, {
                default: () => {
                  return `${validate_component(Card, "Card").$$render(
                    $$result,
                    {
                      size: "small",
                      title: item.name,
                      image: image(item.image) || image(slice.primary.event?.data?.poster),
                      square: true,
                      color: slice.primary.event?.data?.theme,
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
    })() : ``} ${slice.slice_type === "school_booking_form" ? (() => {
      let hasBody = Boolean(asText(slice.primary.text));
      return ` <form class="u-spaceLg" action="?/booking" method="POST">${validate_component(SchoolBooking, "SchoolBooking").$$render($$result, { result: form?.booking }, {}, {
        default: () => {
          return `${hasBody ? `${validate_component(Html, "Html").$$render($$result, {}, {}, {
            default: () => {
              return `${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})} `;
            }
          })}` : ``} `;
        }
      })} </form>`;
    })() : ``} ${slice.slice_type === "upcoming_shows" ? (() => {
      let events = data[slice.id], text = asText(slice.primary.text);
      return `  ${events ? `<div class="u-spaceLg"><div class="header">${validate_component(Html, "Html").$$render($$result, {}, {}, {
        default: () => {
          return `${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.text }, {}, {})} <a style="position: absolute; top: 0.5rem; right: 0;" href="/scen/kalendarium" data-svelte-h="svelte-1yd2mft">Hela kalendariet</a> `;
        }
      })}</div> <div${add_classes((text ? "u-spaceMd" : "").trim())}>${validate_component(Calendar, "Calendar").$$render($$result, { compact: true, events, limit: 6 }, {}, {})}</div> <a class="more-dates svelte-j0z6g1" href="/scen/kalendarium" data-svelte-h="svelte-1pe9quo">Fler speldatum</a> </div>` : ``}`;
    })() : ``} ${slice.slice_type === "instagram-bilder" ? (() => {
      let posts = slice.items, text = asText(slice.primary.heading);
      return `  ${posts ? `<div class="u-spaceLg">${validate_component(Html, "Html").$$render($$result, {}, {}, {
        default: () => {
          return `${validate_component(RichText, "RichText").$$render($$result, { content: slice.primary.heading }, {}, {})} `;
        }
      })} <div${add_classes((text ? "u-spaceMd" : "").trim())}>${validate_component(Instagram, "Instagram").$$render($$result, { posts }, {}, {})}</div> </div>` : ``}`;
    })() : ``} </div>`;
  })}</div> </div>`;
});
export {
  Page as default
};
