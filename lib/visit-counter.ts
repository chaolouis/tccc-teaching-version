let pendingHomeVisit: Promise<number | null> | null = null;
let pendingLoginCount: Promise<number | null> | null = null;
let pendingLoginActivity: Promise<LoginActivityStats | null> | null = null;
let pendingUniqueVisitorCount: Promise<number | null> | null = null;
let pendingAuthenticatedVisit: Promise<boolean> | null = null;

export type LoginActivityStats = {
  lastLoginAt: string | null;
  today: number;
  last7Days: number;
  last30Days: number;
};

export function recordAuthenticatedVisit(): Promise<boolean> {
  if (pendingAuthenticatedVisit) return pendingAuthenticatedVisit;

  const request = fetch("/api/metrics/authenticated-visit", {
    method: "POST",
    credentials: "include",
  })
    .then((response) => response.ok)
    .catch(() => false)
    .finally(() => {
      if (pendingAuthenticatedVisit === request) pendingAuthenticatedVisit = null;
    });

  pendingAuthenticatedVisit = request;
  return request;
}

export function getUniqueVisitorCount(): Promise<number | null> {
  if (pendingUniqueVisitorCount) return pendingUniqueVisitorCount;

  const request = fetch("/api/metrics/unique-visitors", {
    method: "GET",
    cache: "no-store",
  })
    .then(async (response) => {
      if (!response.ok) return null;
      const data: unknown = await response.json();
      return typeof data === "object" && data !== null &&
        "visitors" in data && typeof data.visitors === "number"
        ? data.visitors
        : null;
    })
    .catch(() => null)
    .finally(() => {
      if (pendingUniqueVisitorCount === request) pendingUniqueVisitorCount = null;
    });

  pendingUniqueVisitorCount = request;
  return request;
}

export function recordHomeVisit(): Promise<number | null> {
  if (pendingHomeVisit) return pendingHomeVisit;

  const request = (async () => {
    try {
      const response = await fetch("/api/metrics/home-visits", {
        method: "POST",
      });
      if (!response.ok) return null;

      const data: unknown = await response.json();
      if (
        typeof data === "object" &&
        data !== null &&
        "visits" in data &&
        typeof data.visits === "number"
      ) {
        return data.visits;
      }
      return null;
    } catch {
      return null;
    }
  })().finally(() => {
    if (pendingHomeVisit === request) pendingHomeVisit = null;
  });

  pendingHomeVisit = request;
  return request;
}

export function getLoginCount(): Promise<number | null> {
  if (pendingLoginCount) return pendingLoginCount;

  const request = (async () => {
    try {
      const response = await fetch("/api/metrics/login-count", {
        method: "GET",
        cache: "no-store",
      });
      if (!response.ok) return null;

      const data: unknown = await response.json();
      if (
        typeof data === "object" &&
        data !== null &&
        "logins" in data &&
        typeof data.logins === "number"
      ) {
        return data.logins;
      }
      return null;
    } catch {
      return null;
    }
  })().finally(() => {
    if (pendingLoginCount === request) pendingLoginCount = null;
  });

  pendingLoginCount = request;
  return request;
}

export function getLoginActivity(): Promise<LoginActivityStats | null> {
  if (pendingLoginActivity) return pendingLoginActivity;

  const request = (async () => {
    try {
      const response = await fetch("/api/metrics/login-activity", {
        method: "GET",
        cache: "no-store",
      });
      if (!response.ok) return null;

      const data: unknown = await response.json();
      if (
        typeof data !== "object" ||
        data === null ||
        !("today" in data) ||
        typeof data.today !== "number" ||
        !("last7Days" in data) ||
        typeof data.last7Days !== "number" ||
        !("last30Days" in data) ||
        typeof data.last30Days !== "number" ||
        !("lastLoginAt" in data) ||
        !(typeof data.lastLoginAt === "string" || data.lastLoginAt === null)
      ) {
        return null;
      }

      return {
        today: data.today,
        last7Days: data.last7Days,
        last30Days: data.last30Days,
        lastLoginAt: data.lastLoginAt,
      };
    } catch {
      return null;
    }
  })().finally(() => {
    if (pendingLoginActivity === request) pendingLoginActivity = null;
  });

  pendingLoginActivity = request;
  return request;
}
