import { Heading } from "@/components/typography/heading";
import { Badge } from "@/components/ui/badge";

function Page() {
  return (
    <main className="px-12 mx-auto py-2 flex flex-col gap-12">
      <section className="flex justify-center flex-col items-center gap-2">
        <Badge
          className="max-w-sm tracking-widest font-semibold w-full px-8 py-1 text-accent5 font-syne rounded-none border- bg-accent5/20 border-accent5"
          variant="outline"
        >
          Security Deep Dive
        </Badge>
        <h1 className="text-6xl dark:text-text font-syne font-extrabold max-w-4xl text-center leading-14">
          How <span className="text-accent5">Bcrypt</span> Hashes Passwords
        </h1>
        <p className="text-text-muted max-w-lg text-center text-sm">
          A complete visual walkthrough — from plain text to secure hash, and
          everything in between.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <Heading>What Problem Does bcrypt Solve?</Heading>
        <div className="flex flex-col gap-2 ml-4 w-[60%] font-syne">
          <p className="text-accent2 font-bold">The Problem:</p>
          <span className="text-lg">
            If you store user signup data, including passwords — in plain text,
            anyone who gains access to your database can immediately see and use
            those credentials. A hacker could copy a user’s email and password,
            log in as them without resistance, and take full control of their
            account. They could steal sensitive information, perform
            unauthorized actions, and repeat this process across many users.
          </span>
          <span className="text-lg">
            In short, failing to properly protect stored passwords turns a
            single database breach into a full-scale account takeover risk for
            every user.
          </span>
        </div>
        <div className="flex flex-col ml-4 justify-baseline self-end mt-6 w-[60%] font-syne">
          <p className="text-accent3 font-bold">The Solution:</p>
          <span className="text-lg">
            Bcrypt turns passwords into scrambled data (hashes) that cannot be
            reversed. Even if hackers steal the database, they can&apos;t figure
            out the original passwords
          </span>
        </div>
      </section>
    </main>
  );
}

export default Page;
