import React from "react";
import icarusStatue from "./assets/icarus-statue.png";

const storyParagraph = `
  In the days when craft and courage walked hand in hand, there lived a youth named Icarus,
  son to the clever Daedalus. With feathers bound by wax and hope stitched tight with prayer,
  they fashioned wings and rose from bondage into the open firmament. Never before had mortal
  limbs tasted such liberty. The sea lay hushed beneath them, and the sun crowned the heavens
  like a golden promise. Daedalus bade his son keep the middle path, neither too low nor too high.
  Yet Icarus, feeling the wind answer his will, was seized by wonder. His spirit swelled, not with
  pride alone, but with faith in what a man might dare to become. He climbed closer to the light,
  choosing to burn rather than never to believe. Though the sun undid his wings and the waves cast
  him down, let it not be said that he fell in vain—for in that brief ascent, Icarus proved that
  humanity may rise beyond its chains, and his flight echoes still, inspiring souls to reach toward
  the impossible.
`;

const backgroundText = Array(6).fill(storyParagraph.trim()).join(" ");

export default function IcarusBanner() {
  return (
    <div className="relative mx-auto flex h-72 w-full max-w-3xl items-center justify-center overflow-hidden sm:h-80">
      <p className="icarus-story-text absolute inset-0 overflow-hidden p-4 text-justify font-serif text-[11px] leading-[1.65] text-zinc-500/45 sm:text-xs">
        {backgroundText}
      </p>

      <img
        src={icarusStatue}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute z-10 h-[82%] w-auto max-w-[70%] object-contain grayscale contrast-125 drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]"
      />

      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between px-4 py-4 text-center sm:px-6 sm:py-6">
        <p className="font-serif text-base font-medium tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-xl">
          Icarus laughed as he fell, for he knew
        </p>
        <p className="font-serif text-base font-medium tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-xl">
          To fall means to once have soared
        </p>
      </div>
    </div>
  );
}
