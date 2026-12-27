import { afterEach, describe, expect, it, vi } from "vitest";

describe("Pi App Studio authentication", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses only App Studio's verified identity, not browser-supplied identity fields", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          sessionToken: "verified-session",
          user: { uid: "verified-uid", username: "verified-user" },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const { exchangePiAccessToken } = await import("../pi-auth.server");
    const user = await exchangePiAccessToken("pi-access-token");

    expect(fetchMock).toHaveBeenCalledWith(
      "https://backend.appstudio-u7cm9zhmha0ruwv8.piappengine.com/pi/auth/v1/login",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ accessToken: "pi-access-token" }),
      }),
    );
    expect(user).toEqual({ uid: "verified-uid", username: "verified-user" });
  });

  it("rejects an incomplete App Studio response rather than establishing a session", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(
            JSON.stringify({ sessionToken: "verified-session", user: { uid: "verified" } }),
            { status: 200 },
          ),
        ),
    );

    const { exchangePiAccessToken } = await import("../pi-auth.server");
    await expect(exchangePiAccessToken("pi-access-token")).rejects.toThrow(
      /invalid Pi authentication response/,
    );
  });

  it("stores and returns only App Studio identity, ignoring browser uid and username", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          sessionToken: "verified-session",
          user: { uid: "verified-uid", username: "verified-user" },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const { handleEstablishSession } = await import("../../routes/api/establish-session");
    const response = await handleEstablishSession(
      new Request("https://sultan-sovereignty.vercel.app/api/establish-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accessToken: "pi-access-token",
          uid: "browser-forged-uid",
          username: "browser-forged-user",
        }),
      }),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ uid: "verified-uid", username: "verified-user" });
    expect(response.headers.get("Set-Cookie")).toContain("pi_uid=verified-uid");
    expect(response.headers.get("Set-Cookie")).toContain("HttpOnly");
    expect(response.headers.get("Set-Cookie")).toContain("SameSite=None");
    expect(response.headers.get("Set-Cookie")).toContain("Secure");
    expect(fetchMock.mock.calls[0][1]?.body).toBe(
      JSON.stringify({ accessToken: "pi-access-token" }),
    );
  });
});
