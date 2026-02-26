export function ForWho () {
  return (
    <section className="flex flex-col gap-5 border-b border-b-border-light/20 py-12">
      <h3 className="text-accent-hover font-semibold text-lg md:text-xl lg:text-2xl font-syne">
        {"</>"} <span className="space-x-1">Who&apos;s this for?</span>
      </h3>
      <p className="text-text-muted dark:text-text font-semibold text-xl md:text-2xl lg:text-3xl">
        Not for everyone. Just for you.
      </p>
      <p className="max-w-100 md:max-w-150 lg:max-w-162.5 text-text-muted font-syne">
          This isn&apos;t about experience level. It&apos;s about curiosity. Maybe you just used
          {' '}<code className="border border-border p-1 rounded-sm text-accent4 leading-7">
          bcrypt.hash(){" "}
        </code>
          {' '}for the first time and thought 🤔
      </p>
      <span className="text-[12px] md:text-lg  border-l-4 border-l-accent-hover px-8 py-4 bg-accent-hover/10 max-w-[90%] lg:max-w-1/2 rounded-r-sm font-syne tracking-widest">
        &quot;Wait, what did that actually just do?&quot;
      </span>
      <p className="max-w-100 md:max-w-150 lg:max-w-162.5 text-text-muted font-syne">
          Maybe you&apos;ve used it for two years and realized you&apos;ve never actually thought about it. Both of those developers are in the right place.
          Curiosity isn&apos;t a weakness. It&apos;s the thing that separates developers who grow from developers who stall at every level.
      </p>
    </section>
  );
}