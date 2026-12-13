import React from "react";
import IcarusBanner from "./IcarusBanner";

export function AboutImage() {
  return <IcarusBanner />;
}

const About = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5">
        <p>
          I’m Sai Chaitanya Reddy, a Software Engineer passionate about
          <span className="text-red-500"> Web Development.</span>
        </p>
        <p>
          Currently working at
          <a
            href="https://www.breadfinancial.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-600 hover:underline"
          >
            {" "}
            Bread Financial Holdings
          </a>
          , I focus on building solutions at the intersection of Frontend,
          Backend, and Cloud.
        </p>
        <p>
          I’ve always been curious about learning and experimenting with new
          technologies, and I actively contribute to both commercial projects
          and personal learning.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <span className="font-bold text-lg">Links</span>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a
              href="https://leetcode.com/u/Chaitanya966/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              LeetCode
            </a>
            <a
              href="https://github.com/SaiChaii"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
