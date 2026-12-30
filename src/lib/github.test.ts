import { afterEach, describe, expect, it, vi } from "vitest";
import {
  STAR_RETRY_INTERVAL_MS,
  STAR_SYNC_INTERVAL_MS,
  getProjectsWithLiveStars,
  getScheduleDelay,
  getTincanStars,
} from "./github";

describe("github star sync scheduler", () => {
  it("marks as stale and 0 delay if never fetched before", () => {
    const now = 1_000_000_000_000;
    const res = getScheduleDelay(now, 0);
    expect(res.isStale).toBe(true);
    expect(res.nextDelayMs).toBe(0);
  });

  it("schedules next delay if cache is fresh (e.g. 20 minutes old)", () => {
    const now = 1_000_000_000_000;
    const twentyMinsAgo = now - 20 * 60 * 1000;
    const res = getScheduleDelay(now, twentyMinsAgo);

    expect(res.isStale).toBe(false);
    // Remaining time should be 40 minutes (40 * 60 * 1000 = 2_400_000 ms)
    expect(res.nextDelayMs).toBe(40 * 60 * 1000);
  });

  it("marks as stale if cache is 1 hour or older", () => {
    const now = 1_000_000_000_000;
    const oneHourAgo = now - STAR_SYNC_INTERVAL_MS;
    const res = getScheduleDelay(now, oneHourAgo);

    expect(res.isStale).toBe(true);
    expect(res.nextDelayMs).toBe(0);

    const twoHoursAgo = now - 2 * STAR_SYNC_INTERVAL_MS;
    const res2 = getScheduleDelay(now, twoHoursAgo);
    expect(res2.isStale).toBe(true);
    expect(res2.nextDelayMs).toBe(0);
  });

  it("exports correct 1-hour and 10-minute constants", () => {
    expect(STAR_SYNC_INTERVAL_MS).toBe(60 * 60 * 1000);
    expect(STAR_RETRY_INTERVAL_MS).toBe(10 * 60 * 1000);
  });

  afterEach(() => vi.unstubAllGlobals());

  function useCache(stars: number, updatedAt: number) {
    // The scheduler shares this state across route bundles. Keep these tests offline.
    vi.stubGlobal("__tincanStarState", {
      cache: { stars, updatedAt },
      schedulerStarted: true,
      timer: null,
      inflight: null,
    });
  }

  it("omits stars until the first successful sync", async () => {
    useCache(0, 0);
    expect(await getTincanStars()).toBeNull();
    const projects = await getProjectsWithLiveStars();
    expect(projects.flatMap((p) => p.stats).some((s) => s.label === "Stars")).toBe(false);
  });

  it.each([0, 42])("uses the actual cached count of %d once in each language", async (stars) => {
    useCache(stars, Date.now());
    expect(await getTincanStars()).toBe(stars);
    for (const lang of ["en", "tr"] as const) {
      const projects = await getProjectsWithLiveStars(lang);
      const label = lang === "tr" ? "Yıldız" : "Stars";
      const stats = projects.flatMap((p) => p.stats).filter((s) => s.label === label);
      expect(stats).toEqual([{ label, value: String(stars) }]);
      expect(projects[0].slug).toBe("tincan");
      expect(projects[0].stats).toContainEqual(stats[0]);
    }
  });
});
