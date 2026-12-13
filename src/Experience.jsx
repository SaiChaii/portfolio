import React from "react";

const Experience = ({ img, company, title, timeline }) => {
  return (
    <div className="flex items-center gap-4">
      <img
        src={img}
        alt={company}
        className="h-14 w-14 shrink-0 rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div>
          <p className="text-lg font-semibold text-white">{title}</p>
          <p className="text-sm text-gray-300">{company}</p>
        </div>
        <p className="shrink-0 text-sm text-gray-400">{timeline}</p>
      </div>
    </div>
  );
};

export function ExperienceDetail({ experience, onBack }) {
  return (
    <article className="experience-view w-full">
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-gray-400 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        ← Back to Experience
      </button>

      <header className="mt-8 flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
        {experience.img && (
          <img
            src={experience.img}
            alt=""
            aria-hidden="true"
            className="h-16 w-16 rounded-full object-cover"
          />
        )}
        <div>
          <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {experience.company}
          </h3>
          <p className="mt-2 text-lg text-gray-200">{experience.title}</p>
          <p className="mt-1 text-sm text-gray-400">
            {experience.timeline}
            {experience.location && ` · ${experience.location}`}
          </p>
        </div>
      </header>

      {experience.skills?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {experience.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm text-gray-200"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="mt-10 space-y-8">
        {experience.contributions?.map((contribution) => (
          <section key={contribution.id} className="space-y-3">
            <h4 className="text-xl font-semibold text-white">
              {contribution.title}
            </h4>
            <ul className="space-y-3">
              {contribution.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70"
                  />
                  <p className="leading-relaxed text-gray-300">{detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}

export default Experience;
