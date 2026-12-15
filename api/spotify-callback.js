// One-time Spotify OAuth helper:
// 1. Add https://<your-domain>/api/spotify-callback as a Redirect URI in Spotify Developer Dashboard.
// 2. Visit https://<your-domain>/api/spotify-callback?login=1 to authorize Raji's Spotify account.
// 3. Copy the returned SPOTIFY_REFRESH_TOKEN into your Vercel project environment variables.

import crypto from "node:crypto";

const SCOPES = "user-read-currently-playing user-read-recently-played";
const STATE_COOKIE = "spotify_oauth_state";

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

export default async function handler(req, res) {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return res.status(500).send("Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET env vars.");
  }

  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host;
  const redirectUri = `${proto}://${host}/api/spotify-callback`;
  const secureFlag = proto === "https" ? "; Secure" : "";

  if (req.query.login === "1" || !req.query.code) {
    const state = crypto.randomBytes(16).toString("hex");
    res.setHeader(
      "Set-Cookie",
      `${STATE_COOKIE}=${state}; HttpOnly; SameSite=Lax; Path=/api/spotify-callback; Max-Age=600${secureFlag}`
    );
    const authUrl = new URL("https://accounts.spotify.com/authorize");
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("client_id", clientId);
    authUrl.searchParams.set("scope", SCOPES);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("state", state);
    return res.redirect(authUrl.toString());
  }

  const cookies = parseCookies(req.headers.cookie);
  const expectedState = cookies[STATE_COOKIE];
  const receivedState = String(req.query.state || "");
  res.setHeader(
    "Set-Cookie",
    `${STATE_COOKIE}=; HttpOnly; SameSite=Lax; Path=/api/spotify-callback; Max-Age=0${secureFlag}`
  );

  if (
    !expectedState ||
    !receivedState ||
    expectedState.length !== receivedState.length ||
    !crypto.timingSafeEqual(Buffer.from(expectedState), Buffer.from(receivedState))
  ) {
    return res.status(403).send("Invalid or expired OAuth state. Restart from /api/spotify-callback?login=1.");
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: String(req.query.code),
      redirect_uri: redirectUri,
    }),
  });

  const data = await tokenRes.json();
  if (!tokenRes.ok || !data.refresh_token) {
    return res.status(400).json({ error: "Failed to exchange code", details: data });
  }

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  return res.status(200).send(`
    <!doctype html>
    <html lang="en">
      <body style="font-family:system-ui,sans-serif;max-width:640px;margin:48px auto;padding:24px;background:#FAF8F3;color:#1D1B18;">
        <h2>Spotify Connected!</h2>
        <p>Add this value as <code>SPOTIFY_REFRESH_TOKEN</code> in your Vercel project environment variables and redeploy:</p>
        <textarea readonly style="width:100%;height:110px;padding:12px;font-family:monospace;font-size:13px;">${data.refresh_token}</textarea>
      </body>
    </html>
  `);
}
