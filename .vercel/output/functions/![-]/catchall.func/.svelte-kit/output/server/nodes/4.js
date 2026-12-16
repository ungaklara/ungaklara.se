import * as server from '../entries/pages/_slug_/_slug_/_page.server.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_slug_/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/[slug]/[slug]/+page.server.js";
export const imports = ["_app/immutable/nodes/4.CuKILfvF.js","_app/immutable/chunks/50tk4U0v.js","_app/immutable/chunks/DFEG5QPJ.js","_app/immutable/nodes/3.D5udkqgt.js","_app/immutable/nodes/2.Q6rl4j3O.js","_app/immutable/chunks/D0QH3NT1.js","_app/immutable/chunks/DzKMHGQ9.js","_app/immutable/chunks/CuhYawJg.js","_app/immutable/chunks/KgBtbOsE.js","_app/immutable/chunks/D1d9LTSL.js","_app/immutable/chunks/BTsvDDUk.js","_app/immutable/chunks/BXNlhSNk.js","_app/immutable/chunks/we7TK1Y6.js","_app/immutable/chunks/DoRm5n2O.js","_app/immutable/chunks/BJIWg2fG.js"];
export const stylesheets = ["_app/immutable/assets/colors.SBq0yF7f.css","_app/immutable/assets/Intro.D_iu1klN.css","_app/immutable/assets/Framed.CbSW43UZ.css","_app/immutable/assets/Embed.C7aLUnS4.css","_app/immutable/assets/Card.Djv3lhMV.css","_app/immutable/assets/Calendar.BamIl7pO.css","_app/immutable/assets/Html.qtrrMVJF.css","_app/immutable/assets/2.iPzpy0TW.css"];
export const fonts = [];
