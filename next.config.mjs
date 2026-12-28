import { existsSync } from "node:fs";

const originalTrack = "/not-found/interstellar-theme.mp3";

export default {
  env: {
    NEXT_PUBLIC_AUDIO_SRC: process.env.NEXT_PUBLIC_AUDIO_SRC ||
      (existsSync("public" + originalTrack) ? originalTrack : ""),
  },
};
