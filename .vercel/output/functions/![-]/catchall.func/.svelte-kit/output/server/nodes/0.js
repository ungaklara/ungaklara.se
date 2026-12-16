import * as server from '../entries/pages/_layout.server.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/+layout.server.js";
export const imports = ["_app/immutable/nodes/0.CmA3bJAl.js","_app/immutable/chunks/50tk4U0v.js","_app/immutable/chunks/DFEG5QPJ.js","_app/immutable/chunks/DzKMHGQ9.js","_app/immutable/chunks/BJIWg2fG.js","_app/immutable/chunks/D1d9LTSL.js","_app/immutable/chunks/KgBtbOsE.js"];
export const stylesheets = ["_app/immutable/assets/colors.SBq0yF7f.css","_app/immutable/assets/Html.qtrrMVJF.css","_app/immutable/assets/0.CYpPtXQt.css"];
export const fonts = [];
