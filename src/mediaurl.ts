/**
 * Files kept in Home Assistant's media (media-source://media_source/…) are served from signed addresses that
 * expire. Pictures ask for one when they are shown and ask again well before it runs out.
 */
const LIFE = 24 * 60 * 60;
/** Per address: the signed address, when to ask again, and whether a request is out. */
const cache = new Map<string, { url?: string; next: number; busy?: boolean }>();

interface WsHass {
  callWS?: <T>(msg: Record<string, unknown>) => Promise<T>;
}

/** True for an address in Home Assistant's media. */
export function isMediaSource(url: string | undefined): boolean {
  return !!url && url.startsWith("media-source://");
}

/**
 * A served address for a media-source address: the signed one when it is known, else undefined while it is
 * asked for (`done` runs once it arrives). Other addresses come back unchanged.
 */
export function mediaUrl(url: string, hass: unknown, done: () => void, now = Date.now()): string | undefined {
  if (!isMediaSource(url)) return url;
  let c = cache.get(url);
  const h = hass as WsHass | undefined;
  if ((!c || (now >= c.next && !c.busy)) && h?.callWS) {
    const entry = c ?? { next: 0 };
    c = entry;
    entry.busy = true;
    cache.set(url, entry);
    h.callWS<{ url?: string }>({ type: "media_source/resolve_media", media_content_id: url, expires: LIFE })
      .then((r) => {
        if (!r?.url) throw new Error("no address");
        entry.url = r.url;
        // Ask again halfway through its life; the old address keeps working meanwhile.
        entry.next = Date.now() + (LIFE / 2) * 1000;
      })
      .catch(() => {
        // Not there, or no access: try again in a minute rather than on every redraw.
        entry.next = Date.now() + 60_000;
      })
      .finally(() => {
        entry.busy = false;
        done();
      });
  }
  return c?.url;
}
