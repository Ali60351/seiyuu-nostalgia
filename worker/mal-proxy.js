// Cloudflare Worker: returns the MyAnimeList IDs of a user's completed anime.
// The official MAL API sends no CORS headers, so the app cannot call it directly.
// Requires a secret named MAL_CLIENT_ID.

const ALLOWED_ORIGINS = ["https://ali60351.github.io", "http://localhost:8080"];

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const headers = { Vary: "Origin" };

    if (ALLOWED_ORIGINS.includes(origin)) {
      headers["Access-Control-Allow-Origin"] = origin;
    }

    const reply = (body, status = 200) => Response.json(body, { status, headers });
    // Same error shape as AniList, so the app can show both the same way
    const fail = (message, status) => reply({ errors: [{ message }] }, status);

    const username = new URL(request.url).searchParams.get("username");

    if (!username || !/^[\w-]{1,32}$/.test(username)) {
      return fail("Invalid username", 400);
    }

    const ids = [];
    let url = `https://api.myanimelist.net/v2/users/${username}/animelist?status=completed&limit=1000`;

    while (url) {
      const response = await fetch(url, {
        headers: { "X-MAL-CLIENT-ID": env.MAL_CLIENT_ID }
      });

      if (response.status === 404) {
        return fail("MyAnimeList user not found", 404);
      }

      if (response.status === 403) {
        return fail("This MyAnimeList list is not public", 403);
      }

      if (!response.ok) {
        return fail(`MyAnimeList request failed (${response.status})`, 502);
      }

      const { data, paging } = await response.json();
      data.forEach(entry => ids.push(entry.node.id));
      url = paging.next;
    }

    return reply({ ids });
  }
};
