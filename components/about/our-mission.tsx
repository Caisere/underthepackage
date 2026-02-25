export function OurMission () {
  return (
    <section className="flex flex-col-reverse gap-2 md:flex-row items-start justify-between border-b border-b-border-light/20 py-12 relative">
      <div className="flex flex-col gap-4 max-w-[400px] md:max-w-[600px] lg:max-w-[700px] w-full text-muted-foreground text-[16px] md:text-lg  lg:text-xl font-syne">
        <p className="leading-9 -tracking-wide">
          Every junior developer knows the feeling — you follow the docs, the
          code works, and you move on. But{" "}
          <span className="text-accent2 dark:text-text font-bold">
            &quot;it works&quot;
          </span>{" "}
          and{" "}
          <span className="text-accent2 dark:text-text font-bold">
            &quot;I understand it&quot;
          </span>{" "}
          are two very different things.
        </p>
        <p className="leading-9 -tracking-wide">
          That gap shows up in debugging, in interviews, and in the quiet moment
          when a colleague asks you to explain something you&apos;ve used a
          dozen times. You open your mouth and realize — you can use it, but you
          can&apos;t explain it.
        </p>
        <p className="leading-9 -tracking-wide">
          <span className="text-accent-hover font-semibold">
            underthepackage.dev
          </span>{" "}
          was built to close that gap. Not because &quot;you should know
          everything,&quot; but because understanding your tools makes you a
          more confident, capable, and curious developer.
        </p>
        <p className="leading-9 -tracking-wide">
          Every package we cover gets three things: a{" "}
          <span className="text-accent-hover font-semibold">
            visual breakdown{" "}
          </span>
          visual breakdown that shows you the flow, a{" "}
          <span className="text-accent-hover font-semibold">
            real-life analogy{" "}
          </span>{" "}
          that makes the concept stick before you see a single line of code, and
          a{" "}
          <span className="text-accent-hover font-semibold">
            code walkthrough{" "}
          </span>{" "}
          that shows you exactly what&apos;s happening under the surface.
        </p>
        <p className="leading-9 -tracking-wide">
          No long documentation pages. No assumed knowledge. No jargon for the
          sake of jargon. Just honest, clear explanations built for developers
          who are still figuring things out — and aren&apos;t ashamed of it.
        </p>
      </div>
      <div className="max-w-[350px] border-l-4 border border-l-accent-hover px-6 py-8 rounded-lg text-muted-foreground sticky top-0 right-0 z-40 md:z-0 bg-stone-50 dark:bg-bg-card">
        <div className="flex flex-col gap-1 w-[90%] text-[12px] md:text-sm font-syne">
          <span>
            The best engineers aren&apos;t the ones who know the most packages.
          </span>
          <span>They&apos;re the ones who actually understand them. </span>
        </div>
      </div>
    </section>
  );
}