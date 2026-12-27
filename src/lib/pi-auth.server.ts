const APP_STUDIO_LOGIN_URL =
  "https://backend.appstudio-u7cm9zhmha0ruwv8.piappengine.com/pi/auth/v1/login";

export interface VerifiedPiUser {
  uid: string;
  username: string;
}

export async function exchangePiAccessToken(accessToken: string): Promise<VerifiedPiUser> {
  const response = await fetch(APP_STUDIO_LOGIN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessToken }),
  });
  if (!response.ok) {
    throw new Error(`App Studio rejected the Pi access token (${response.status})`);
  }

  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    result === null ||
    !("sessionToken" in result) ||
    typeof result.sessionToken !== "string" ||
    result.sessionToken.length === 0 ||
    !("user" in result) ||
    typeof result.user !== "object" ||
    result.user === null ||
    !("uid" in result.user) ||
    typeof result.user.uid !== "string" ||
    result.user.uid.length === 0 ||
    !("username" in result.user) ||
    typeof result.user.username !== "string" ||
    result.user.username.length === 0
  ) {
    throw new Error("App Studio returned an invalid Pi authentication response");
  }

  return { uid: result.user.uid, username: result.user.username };
}
