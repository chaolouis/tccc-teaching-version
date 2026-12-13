import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getLoginActivity,
  getLoginCount,
  recordHomeVisit,
} from "../lib/visit-counter";

describe("home visit counter", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("deduplicates concurrent requests from one page load", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ visits: 12 }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const first = recordHomeVisit();
    const second = recordHomeVisit();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/metrics/home-visits", {
      method: "POST",
    });
    await expect(Promise.all([first, second])).resolves.toEqual([12, 12]);
  });

  it("counts a later visit after the prior request completes", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ visits: 12 }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ visits: 13 }) });
    vi.stubGlobal("fetch", fetchMock);

    await expect(recordHomeVisit()).resolves.toBe(12);
    await expect(recordHomeVisit()).resolves.toBe(13);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("reads the all-user login total without caching", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ logins: 27 }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getLoginCount()).resolves.toBe(27);
    expect(fetchMock).toHaveBeenCalledWith("/api/metrics/login-count", {
      method: "GET",
      cache: "no-store",
    });
  });

  it("reads aggregate login activity and the latest login time", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        lastLoginAt: "2026-12-07T08:00:00.000Z",
        today: 3,
        last7Days: 14,
        last30Days: 51,
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getLoginActivity()).resolves.toEqual({
      lastLoginAt: "2026-12-07T08:00:00.000Z",
      today: 3,
      last7Days: 14,
      last30Days: 51,
    });
    expect(fetchMock).toHaveBeenCalledWith("/api/metrics/login-activity", {
      method: "GET",
      cache: "no-store",
    });
  });
});
