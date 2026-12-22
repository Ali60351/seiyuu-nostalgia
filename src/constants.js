// Cloudflare Worker in worker/mal-proxy.js
export const MAL_PROXY_URL = "https://seiyuu-mal-proxy.ali60351.workers.dev";

export const Enums = {
  Mode: {
    MAL: "MyAnimeList",
    AL: "AniList"
  },
  Languages: {
    ENGLISH: "ENGLISH",
    JAPANESE: "JAPANESE",
  }
};

export const Dictionaries = {
  Mode: {
    "MyAnimeList (MAL)": Enums.Mode.MAL,
    "AniList (AL)": Enums.Mode.AL
  },
  Languages: {
    Japanese: Enums.Languages.JAPANESE,
    English: Enums.Languages.ENGLISH,
  }
};
