// Vercel Serverless Function: GET /api/spotify
// Returns Raji's live Spotify currently-playing track (or most recently played + recent queue).
// Required env vars: SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT = "https://api.spotify.com/v1/me/player/recently-played?limit=5";

async function getAccessToken() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return null;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token || null;
}

function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function lookupItunesPreview(title, artist) {
  try {
    const q = encodeURIComponent(`${title} ${artist}`);
    const r = await fetch(`https://itunes.apple.com/search?term=${q}&media=music&limit=5`);
    if (!r.ok) return null;
    const j = await r.json();
    const targetTitle = normalizeText(title);
    const primaryArtist = normalizeText(String(artist || "").split(",")[0]);
    const match = (j.results || []).find((item) => {
      if (!item.previewUrl) return false;
      const candTitle = normalizeText(item.trackName);
      const candArtist = normalizeText(item.artistName);
      const titleMatches =
        candTitle === targetTitle ||
        candTitle.includes(targetTitle) ||
        targetTitle.includes(candTitle);
      const artistMatches =
        !primaryArtist ||
        candArtist === primaryArtist ||
        candArtist.includes(primaryArtist) ||
        primaryArtist.includes(candArtist);
      return titleMatches && artistMatches;
    });
    return match ? match.previewUrl : null;
  } catch {
    return null;
  }
}

async function lookupDeezerPreview(title, artist) {
  try {
    const primaryArtist = String(artist || "").split(",")[0].trim();
    const q = encodeURIComponent(`artist:"${primaryArtist}" track:"${title}"`);
    const r = await fetch(`https://api.deezer.com/search?limit=5&q=${q}`);
    if (!r.ok) return null;
    const j = await r.json();
    const targetTitle = normalizeText(title);
    const targetArtist = normalizeText(primaryArtist);
    const match = (j.data || []).find((item) => {
      if (!item.preview) return false;
      return normalizeText(item.title) === targetTitle &&
        normalizeText(item.artist?.name) === targetArtist;
    });
    return match ? match.preview : null;
  } catch {
    return null;
  }
}

function shapeTrack(item) {
  if (!item) return null;
  return {
    title: item.name,
    artist: (item.artists || []).map((a) => a.name).join(", "),
    album: item.album?.name || "",
    albumArt: item.album?.images?.[0]?.url || item.album?.images?.[1]?.url || null,
    spotifyUrl: item.external_urls?.spotify || null,
    previewUrl: item.preview_url || null,
    durationMs: item.duration_ms || 180000,
  };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cache-Control", "s-maxage=20, stale-while-revalidate=40");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      return res.status(200).json({
        configured: false,
        isPlaying: false,
        message: "SPOTIFY_REFRESH_TOKEN not configured yet",
      });
    }

    const headers = { Authorization: `Bearer ${accessToken}` };

    const [nowRes, recentRes] = await Promise.all([
      fetch(NOW_PLAYING_ENDPOINT, { headers }),
      fetch(RECENTLY_PLAYED_ENDPOINT, { headers }),
    ]);

    let recentTracks = [];
    if (recentRes.ok) {
      const recentJson = await recentRes.json();
      const seen = new Set();
      recentTracks = (recentJson.items || [])
        .map((entry) => shapeTrack(entry.track))
        .filter((t) => {
          if (!t || seen.has(t.title)) return false;
          seen.add(t.title);
          return true;
        })
        .slice(0, 4);
    }

    let current = null;
    let isPlaying = false;
    let progressMs = 0;

    if (nowRes.status === 200) {
      const nowJson = await nowRes.json();
      if (nowJson && nowJson.item) {
        current = shapeTrack(nowJson.item);
        isPlaying = Boolean(nowJson.is_playing);
        progressMs = nowJson.progress_ms || 0;
      }
    }

    if (!current && recentTracks.length > 0) {
      current = recentTracks[0];
      isPlaying = false;
      progressMs = 0;
    }

    if (!current) {
      return res.status(200).json({ configured: true, isPlaying: false });
    }

    if (!current.previewUrl) {
      current.previewUrl =
        (await lookupDeezerPreview(current.title, current.artist)) ||
        (await lookupItunesPreview(current.title, current.artist));
    }

    return res.status(200).json({
      configured: true,
      isPlaying,
      progressMs,
      ...current,
      recent: recentTracks,
    });
  } catch {
    return res.status(200).json({ configured: false, isPlaying: false });
  }
}
