import { Heading } from "../typography/heading";

export function BcryptProblemSolution() {
  return (
    <section className="flex flex-col gap-3 py-12 border-b border-stone-300 dark:border-stone-800">
      <Heading>What Problem Does bcrypt Solve?</Heading>
      <div className="flex flex-col gap-2 md:ml-4 lg:w-[60%] font-syne">
        <p className="text-accent2 font-bold">The Problem:</p>
        <span className="text-lg">
          If you store user signup data, including passwords, in plain text,
          anyone who gains access to your database can immediately see and use
          those credentials. A hacker could copy a user’s email and password,
          log in as them without resistance, and take full control of their
          account. They could steal sensitive information, perform unauthorized
          actions, and repeat this process across many users.
        </span>
        <span className="text-lg">
          In short, failing to properly protect stored passwords turns a single
          database breach into a full-scale account takeover risk for every
          user on your platform.{" "}
          <code className="border border-border p-1 rounded-sm font-syne text-red-400">
            One breach. Every account. That&apos;s the risk.
          </code>
        </span>
        <div className="border p-4 md:w-[80%] rounded-lg mt-4 flex flex-col gap-3 bg-stone-50 dark:bg-bg-card">
          <p>User input a password</p>
          <span className="text-text-muted text-sm">
            Everything starts with the plain text password the user types. This
            raw string is what we need to protect — we must never store it
            directly in our database.
          </span>
          <div className="border p-4 md:w-[80%] rounded-lg mt-4 flex flex-col gap-3">
            <p>Input</p>
            <div>
              <p className="space-x-4 text-sm md:text-lg">
                <code className="border border-border p-1 rounded-sm text-sm font-syne text-text-muted">
                  User types:
                </code>{" "}
                <code className="border border-border p-1 rounded-sm font-syne text-green">
                  &quot;myPassword123&quot;
                </code>
              </p>
            </div>
            <span className="text-pink-400 text-sm md:text-lg">
              const <span className="text-accent5">password</span> ={" "}
              <span className="text-amber-300">{"myPassword123"}</span>{" "}
              <span className="text-xs ml-2 text-text-muted">
                {"//"} Never save this in Database(DB)
              </span>
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col ml-4 justify-baseline md:self-end mt-6 md:w-[80%] lg:w-[60%] font-syne">
        <p className="text-accent3 font-bold">The Solution:</p>
        <span className="text-lg">
          Bcrypt turns passwords into scrambled (encrypted, encoded, hashes)
          data that cannot be reversed. Even if hackers steal the database, they
          can&apos;t figure out the original passwords
        </span>
        <div className="flex flex-col items-start gap-4 mx-auto mt-5 justify-center border p-4 rounded-lg bg-stone-50 dark:bg-bg-card">
          <p>
            User Enters:{" "}
            <code className="border border-border p-1 rounded-sm font-syne text-accent5">
              MyPassword123
            </code>
          </p>
          <p className="flex flex-col md:flex-row justify-center">
            Bcrypt Transform:{" "}
            <code className="border  border-border p-1 rounded-sm font-syne text-accent5 mx-1">
              MyPassword123
            </code>{" "}
            t0{" "}
            <code className="border border-border p-1 rounded-sm font-syne text-green break-all ml-1">
              $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl...
            </code>
          </p>
        </div>
      </div>
    </section>
  );
}
