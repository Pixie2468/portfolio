import { profileContent } from "@/content/profile";
import { ArrowUpRightIcon } from "./icons";
import { MotionReveal } from "./motion-reveal";

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={standalone ? "py-14 md:py-20" : "border-b border-rule py-16 md:py-24"}
    >
      <div className="mx-auto max-w-6xl space-y-16 px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-6">
            <h2 id="about-heading" className="font-mono text-xs font-medium text-accent-ink">
              BACKGROUND
            </h2>
            <div className="mt-4 space-y-5">
              {profileContent.intro.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={
                    idx === 0
                      ? "max-w-[54ch] font-serif text-xl leading-relaxed text-ink sm:text-2xl"
                      : "max-w-[56ch] text-base leading-relaxed text-pretty text-ink-subtle"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-accent bg-surface px-5 py-4">
              <p className="font-mono text-xs font-medium text-accent-ink">
                OUTSIDE WORK
              </p>
              <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-pretty text-ink sm:text-base">
                {profileContent.focusNote}
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="lg:col-span-6">
            <h2 className="font-mono text-xs font-medium text-ink-subtle">
              HOW I WORK
            </h2>
            <ol className="mt-4 divide-y divide-rule border-t border-b border-rule">
              {profileContent.approach.map((item) => (
                <li
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="font-mono text-xs font-medium text-accent-ink tabular-nums sm:col-span-2">
                    {item.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-heading text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-pretty text-ink-subtle">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </MotionReveal>
        </div>

        {/* Experience + Education */}
        <div className="grid grid-cols-1 gap-12 border-t border-rule pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-mono text-xs font-medium text-accent-ink">
              EXPERIENCE
            </h2>
            <div className="mt-4 divide-y divide-rule border-t border-b border-rule">
              {profileContent.experience.map((item) => (
                <div key={`${item.organization}-${item.role}`} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      {item.role} ·{" "}
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent-ink underline underline-offset-4 hover:text-ink"
                        >
                          <span>{item.organization}</span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      ) : (
                        <span className="text-accent-ink">{item.organization}</span>
                      )}
                    </h3>
                    <span className="font-mono text-xs text-ink-subtle">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-subtle">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-mono text-xs font-medium text-accent-ink">
              EDUCATION &amp; RECOGNITION
            </h2>
            <div className="mt-4 border border-rule bg-surface p-5">
              <p className="font-mono text-xs text-ink-subtle">
                {profileContent.education.period}
              </p>
              <h3 className="mt-1 font-heading text-lg font-semibold text-ink">
                {profileContent.education.degree}
              </h3>
              <p className="text-sm text-ink-subtle">
                {profileContent.education.institution}
              </p>
              <p className="mt-2 font-mono text-xs text-ink-subtle">
                {profileContent.education.previous}
              </p>

              <ul className="mt-4 space-y-2 border-t border-rule pt-4 text-sm text-ink">
                {profileContent.education.recognitions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="border-t border-rule pt-12">
          <h2 className="font-mono text-xs font-medium text-accent-ink">
            TECHNICAL STACK
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profileContent.skills.map((group) => (
              <div
                key={group.category}
                className="border border-rule bg-surface p-5"
              >
                <h3 className="font-heading text-base font-semibold text-ink">
                  {group.category}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border border-rule bg-canvas px-2 py-1 font-mono text-xs text-ink-subtle"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
