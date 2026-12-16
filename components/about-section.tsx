import { profileContent } from "@/content/profile";
import { MotionReveal } from "./motion-reveal";

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={standalone ? "py-14 md:py-20" : "border-b border-rule py-16 md:py-24"}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-6">
            <h2 id="about-heading" className="font-mono text-xs font-medium text-accent-ink">
              IN SHORT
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
                WHAT KEEPS ME CURIOUS
              </p>
              <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-pretty text-ink sm:text-base">
                {profileContent.focusNote}
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="lg:col-span-6">
            <p className="font-mono text-xs font-medium text-ink-subtle">
              THREE HABITS I TRY TO KEEP
            </p>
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
      </div>
    </section>
  );
}
