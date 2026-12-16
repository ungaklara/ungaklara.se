import { startOfDay, parseJSON } from "date-fns";
const TICKSTER_API_KEY = "97fd2d0b9b29eee21f0aae4ea1ecd887";
const POSTMARK_API_TOKEN = "4def2d4a-b0b9-4aaf-bbb8-ab5647077927";
const MARKETHYPE_API_KEY = "b0e66090-963a-4c49-b400-7c35a0212d9f";
const store = {};
const EVENT_URL = /https?:\/\/(?:secure|www).tickster.com\/(?:\w{2}\/(?:events\/)?)?(.+?)(?:\/|$)/;
async function getProduction(url, { platform, fetch }) {
  if (!url) return null;
  const store2 = getStore(platform);
  try {
    const match = url.match(EVENT_URL);
    if (!match) return null;
    const [, id] = match;
    const cached = await store2.get(id);
    if (cached) return JSON.parse(cached);
    const res = await fetch(
      `https://api.tickster.com/sv/api/0.4/events/${id}?key=${TICKSTER_API_KEY}`
    );
    if (!res.ok) return null;
    const body = await res.json();
    const today = startOfDay(/* @__PURE__ */ new Date());
    const production = {
      ...body,
      childEvents: void 0,
      shows: body?.childEvents.filter((event) => parseJSON(event.start) >= today).map((event) => {
        return { ...event, goods: void 0 };
      })
    };
    await store2.put(id, JSON.stringify(production), {
      expirationTtl: 60 * 10
      // 10 minutes
    });
    return production;
  } catch (err) {
    return null;
  }
}
function getStore(platform) {
  return platform?.env.STORE || {
    async get(key) {
      return store[key];
    },
    async getWithMetadata(key) {
      return {
        value: await this.get(key),
        metadata: null,
        cacheStatus: null
      };
    },
    async delete(key) {
      delete store[key];
    },
    async list() {
      return {
        cacheStatus: null,
        list_complete: true,
        keys: Object.keys(store).map((name) => ({ name }))
      };
    },
    async put(key, value) {
      store[key] = value;
    }
  };
}
export {
  MARKETHYPE_API_KEY as M,
  POSTMARK_API_TOKEN as P,
  getProduction as g
};
