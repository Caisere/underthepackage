import { ourApproach } from "@/lib/constant";

function Page() {
  return (
    <main className="flex flex-col gap-8">
      <section className="flex flex-col gap-4 border-b border-b-border-light/20 py-12">
        <h2 className="text-accent-hover font-semibold">
          {"</>"} <span className="space-x-1">About this project</span>
        </h2>
        <div className="flex flex-col gap-2 max-w-[400px] md:max-w-[500px] lg:max-w-[730px] w-full font-bold font-syne">
          <span className="text-secondary-foreground text-3xl md:text-4xl lg:text-7xl">
            You&apos;ve been using packages.
          </span>
          <span className="text-accent4 text-3xl md:text-4xl lg:text-7xl">
            It&apos;s time to understand them.
          </span>
        </div>
      </section>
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
            That gap shows up in debugging, in interviews, and in the quiet
            moment when a colleague asks you to explain something you&apos;ve
            used a dozen times. You open your mouth and realize — you can use
            it, but you can&apos;t explain it.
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
            that makes the concept stick before you see a single line of code,
            and a{" "}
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
        <div className="max-w-[350px] border-l-4 border border-l-accent-hover px-6 py-8 rounded-lg text-muted-foreground sticky top-0 right-0 z-40 md:z-0 bg-bg">
          <div className="flex flex-col gap-1 w-[90%] text-[12px] md:text-sm font-syne">
            <span>
              The best engineers aren&apos;t the ones who know the most
              packages.
            </span>
            <span>They&apos;re the ones who actually understand them. </span>
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-4 border-b border-b-border-light/20 py-12">
        <h3 className="text-accent-hover font-semibold text-lg md:text-xl lg:text-2xl font-syne">
          {"</>"} <span className="space-x-1">Our Approach</span>
        </h3>
        <p className="text-text-muted dark:text-text font-semibold text-xl md:text-3xl lg:text-4xl">
          What we believe about learning
        </p>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {ourApproach.map((approach) => (
            <div
              key={approach.id}
              className="bg-card border border-border rounded-lg p-6 flex gap-[14px] transition-colors duration-200 hover:border-accent4 hover:-translate-y-[3px] font-syne"
            >
              <span className="text-accent-hover text-lg md:text-xl lg:text-2xl">
                0{approach.id}
              </span>
              <div className="w-[80%]">
                <p className="text-lg md:text-xl lg:text-2xl font-semibold">
                  {approach.title}.
                </p>
                <span className="text-text-muted">{approach.description}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-5 border-b border-b-border-light/20 py-12">
        <h3 className="text-accent-hover font-semibold text-lg md:text-xl lg:text-2xl font-syne">
          {"</>"} <span className="space-x-1">Who&apos;s this for?</span>
        </h3>
        <p className="text-text-muted dark:text-text font-semibold text-xl md:text-2xl lg:text-3xl">
          Not for everyone. Just for you.
        </p>
        <p className="max-w-[400px] md:max-w-[600px] lg:max-w-[650px] text-text-muted font-syne">
          This isn&apos;t for senior engineers who&apos;ve seen it all.
          It&apos;s for the developer who just used{" "}
          <code className="border border-border p-1 rounded-sm text-accent4 leading-7">
            bcrypt.hash(){" "}
          </code>
          for the first time and thought —
        </p>
        <span className="text-[12px] md:text-lg  border-l-4 border-l-accent-hover px-8 py-4 bg-accent-hover/10 max-w-[90%] lg:max-w-1/2 rounded-r-sm">
          &quot;Wait, what did that actually just do?&quot;
        </span>
        <p className="max-w-[400px] md:max-w-[600px] lg:max-w-[650px] text-text-muted font-syne">
          If that sounds like you, you&apos;re in the right place. Curiosity is
          not a weakness. It&apos;s the thing that separates developers who grow
          from developers who stall.
        </p>
      </section>
    </main>
  );
}

export default Page;
