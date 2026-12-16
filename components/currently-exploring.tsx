import { profileContent } from "@/content/profile";
import { MotionReveal } from "./motion-reveal";

export function CurrentlyExploring() {
  return (
    <section
      id="currently-exploring"
      aria-labelledby="currently-exploring-heading"
      className="border-b border-rule bg-surface-muted/40 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-accent-ink">
              LOG · CURRENTLY EXPLORING
            </p>
            <h2
              id="currently-exploring-heading"
              className="mt-2 font-heading text-3xl font-semibold text-balance text-ink"
            >
              Active threads on{" "}
              <span className="font-serif font-normal italic text-accent-ink">
                my desk.
              </span>
            </h2>
            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-pretty text-ink-subtle">
              Experiments, reading topics, and engineering questions I am
              working through right now.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-rule pl-6 sm:pl-8">
              {profileContent.currentlyExploring.map((item, index) => (
                <MotionReveal
                  key={item.topic}
                  delay={index * 0.04}
                  className={
                    index === profileContent.currentlyExploring.length - 1
                      ? "relative pb-0"
                      : "relative pb-8"
                  }
                >
                  <li>
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[29px] size-2.5 border border-accent bg-canvas sm:-left-[37px]"
                    />
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="text-accent-ink">{item.period}</span>
                      <span className="text-ink-muted">/</span>
                      <span className="text-ink-subtle">{item.area}</span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-lg font-semibold text-ink">
                      {item.topic}
                    </h3>
                    <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-pretty text-ink-subtle">
                      {item.note}
                    </p>
                  </li>
                </MotionReveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
