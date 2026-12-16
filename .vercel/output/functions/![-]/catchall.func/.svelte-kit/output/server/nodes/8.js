import * as server from '../entries/pages/scen/kalendarium/_page.server.js';

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/scen/kalendarium/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/scen/kalendarium/+page.server.js";
export const imports = ["_app/immutable/nodes/8.CV2IyzsR.js","_app/immutable/chunks/50tk4U0v.js","_app/immutable/chunks/DFEG5QPJ.js","_app/immutable/chunks/DoRm5n2O.js","_app/immutable/chunks/D0QH3NT1.js","_app/immutable/chunks/DzKMHGQ9.js","_app/immutable/chunks/CuhYawJg.js","_app/immutable/chunks/BXNlhSNk.js","_app/immutable/nodes/5.pTj2iTrd.js","_app/immutable/chunks/D1d9LTSL.js","_app/immutable/chunks/BJIWg2fG.js","_app/immutable/chunks/FFNJyvrw.js"];
export const stylesheets = ["_app/immutable/assets/colors.SBq0yF7f.css","_app/immutable/assets/Intro.D_iu1klN.css","_app/immutable/assets/Framed.CbSW43UZ.css","_app/immutable/assets/Calendar.BamIl7pO.css","_app/immutable/assets/Html.qtrrMVJF.css","_app/immutable/assets/Event.Dn9UXIIw.css","_app/immutable/assets/5.DDgT4XcM.css"];
export const fonts = [];
