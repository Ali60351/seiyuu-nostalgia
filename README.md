# seiyuu-nostalgia

## Purpose

While watching a new Anime have you ever felt that you have heard the voice of a specfic character
somewhere before and got curious about it? This website is exists exactly to sate that curiosity.

## Screenshots

Search for the anime you are watching:

![Search box listing Steins;Gate titles](docs/screenshots/search.jpg)

Select a character:

![Steins;Gate characters with their voice actors](docs/screenshots/characters.jpg)

See who else that voice actor has played in anime you have completed:

![Mamoru Miyano's other characters](docs/screenshots/results.jpg)

## Steps

1. Fetch user's completed Anime List via `MyAnimeList` or `AniList`.
2. Search for the anime you are watching.
3. Select the character you are curious about.

## APIs Utilized

1. [MyAnimeList API v2](https://myanimelist.net/apiconfig/references/api/v2) is used to get `MyAnimeList` user, through a Cloudflare Worker ([worker/mal-proxy.js](worker/mal-proxy.js)). The Worker needs a secret named `MAL_CLIENT_ID`.
2. [AniList API v2](https://anilist.gitbook.io/anilist-apiv2-docs/) is used to get `AniList` user, anime, voice actors and characters.

## Report

You can report issues to me via Reddit at `/u/ali60351` or create an issue in the repository.