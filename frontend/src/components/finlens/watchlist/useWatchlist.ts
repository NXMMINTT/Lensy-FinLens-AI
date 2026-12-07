"use client";

import { useCallback, useEffect, useState } from "react";

import { parseWatchlist, serializeWatchlist, WATCHLIST_KEY, WATCHLIST_MAX, type Seen, type WatchItem } from "@/lib/watchlist";

const EVENT = "finlens:watchlist";

function read(): WatchItem[] {
  try {
    return parseWatchlist(window.localStorage.getItem(WATCHLIST_KEY));
  } catch {
    return [];
  }
}

function write(items: WatchItem[]) {
  try {
    window.localStorage.setItem(WATCHLIST_KEY, serializeWatchlist(items));
  } catch {
    // storage full or blocked (private mode): the list just isn't kept
  }
  window.dispatchEvent(new Event(EVENT));
}

/** The watchlist in this browser, kept in step across tabs and components. `ready` is false until it has been read. */
export function useWatchlist() {
  const [items, setItems] = useState<WatchItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setItems(read());
    sync();
    setReady(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const follow = useCallback((code: string, seen: Seen) => {
    const cur = read();
    if (cur.some((i) => i.code === code) || cur.length >= WATCHLIST_MAX) return;
    write([...cur, { code, addedAt: new Date().toISOString().slice(0, 10), seen }]);
  }, []);
  const unfollow = useCallback((code: string) => write(read().filter((i) => i.code !== code)), []);
  /** "รับทราบแล้ว": what the fund looks like now becomes what was last seen. */
  const markSeen = useCallback((code: string, seen: Seen) => write(read().map((i) => (i.code === code ? { ...i, seen } : i))), []);

  return { items, ready, follow, unfollow, markSeen, full: items.length >= WATCHLIST_MAX };
}
