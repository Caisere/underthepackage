import { Badge } from "../ui/badge";

export function BcryptHero () {
  return (
    <section className="flex justify-center flex-col items-center gap-2">
      <Badge
        className="max-w-sm tracking-widest font-semibold w-full px-8 py-1 text-accent5 font-syne rounded-none border- bg-accent5/20 border-accent5"
        variant="outline"
      >
        Security Deep Dive
      </Badge>
      <h1 className="text-2xl md:text-4xl lg:text-6xl dark:text-text font-syne font-extrabold max-w-4xl text-center lg:leading-14">
        How <span className="text-accent5">Bcrypt</span> Hashes Passwords
      </h1>
      <p className="text-text-muted max-w-lg text-center text-sm">
        A complete visual walkthrough — from plain text to secure hash, and
        everything in between.
      </p>
      <Badge variant="outline" className="py-1 px-6 inline-flex gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent3 opacity/75" />
          <span className="relative h-2 w-2 bg-accent3 inline-flex rounded-full" />
        </span>
        <p className="text-sm font-light">
          npm install bcrypt - pnpm/yarn/bun add bcrypt
        </p>
      </Badge>
    </section>
  );
}