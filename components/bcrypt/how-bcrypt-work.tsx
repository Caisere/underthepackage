import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Heading } from "../typography/heading";

export function HowBcryptWork() {
  return (
    <section className="flex flex-col gap-3 border-b pb-12 border-stone-300 dark:border-stone-800">
      <HowBcryptPrevent />
      {/* Salt */}
      <Salt />
      {/* saltRound */}
      <SaltRound />
      {/* final hash */}
      <FinalHash />
    </section>
  );
}


function HowBcryptPrevent() {
  return (
    <>
      <Heading>How Bcrypt Prevent This!</Heading>
      <p className="font-syne">
        Bcrypt takes user&apos;s{" "}
        <code className="border border-border p-1 rounded-sm font-syne text-accent5">
          plain password
        </code>
        , generate a{" "}
        <code className="border border-border p-1 rounded-sm font-syne text-accent5">
          Salt
        </code>{" "}
        and takes the{" "}
        <code className="border border-border p-1 rounded-sm font-syne text-accent5">
          saltRound or Cost Factor
        </code>{" "}
        provided by you (The Developer) using the{" "}
        <code className="border border-border p-1 rounded-sm font-syne text-accent5">
          bcrypt.hash()
        </code>
        to return a scrambled string (hashed version of the password).
      </p>
      <span className="font-syne">But wait 🤔</span>{" "}
      <span className="font-syne underline">
        What is Salt and saltRound/Cost Factor?
      </span>
    </>
  );
}

function Salt() {
  return (
    <div className="pb-12 mt-6 flex flex-col gap-2">
      <Heading label="01">Salt</Heading>
      <p className="flex flex-col gap-2 lg:w-[80%] font-syne">
        Before hashing, bcrypt generates a cryptographically secure random salt
        (usually binary- 0 & 1) using your OS&apos;s random number generator. It
        collects unpredictable system noise (CPU timing, memory states) to
        produce 16 random bytes, then encodes them into 22 characters.
      </p>
      <div className="flex flex-col gap-2 lg:w-[60%] font-syne">
        <p className="text-accent-hover text-xl">Generate Random bytes</p>
        <ul>
          <li>
            Bcrypt asks the user&apos;s system for 16 random bytes using a
            cryptographically secure Random Number Generator
          </li>
          <li>These bytes are raw binary data, not letters or numbers</li>
        </ul>
      </div>
      <div className="flex flex-col gap-2 lg:w-[60%] font-syne">
        <p className="text-accent-hover text-xl">Encode the bytes</p>
        <ul className="list-disc flex flex-col gap-2 ml-4">
          <li>
            Since we can&apos;t store raw binary easily in a string, bcrypt
            encodes the bytes using its modified Base64.
          </li>
          <li>
            The result of the encoding is a text-safe string consisting of:
            <ul className="list-decimal ml-6">
              <li>Uppercase letters (A-Z)</li>
              <li>Lowercase letters (a-z)</li>
              <li>Numbers (0-9)</li>
              <li>. and /</li>
            </ul>
          </li>
        </ul>
      </div>
      <div className="border p-4 md:w-full rounded-lg mt-4 flex flex-col gap-4 bg-stone-50 dark:bg-bg-card">
        <span className="flex flex-col gap-2">
          <p className="text-sm text-text-muted">SALT GENERATION</p>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            {" "}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-xs md:text-sm">
              OS Random Noise
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-sm">
              16 random bytes
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-sm">
              Bytes Encoding
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-green">
              {"N9qo8uLOickgx2ZMRZoMye"}
            </code>
          </span>
        </span>
        <div className="flex flex-col gap-4 md:gap-2">
          <p className="text-sm">Why Random?</p>
          <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
            <code className="border border-accent5 bg-accent5/20 p-1 rounded-sm font-syne text-accent5 ">
              &quot;myPassword123&quot; +{" "}
              <span className="text-accent2">saltA (random)</span>
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted">
              hash_A
            </code>
          </span>
          <span className="flex flex-col md:flex-row items-center gap-3 md:gap-2">
            <code className="border border-accent5 bg-accent5/20 p-1 rounded-sm font-syne text-accent5">
              &quot;myPassword123&quot; +{" "}
              <span className="text-accent-hover">saltB (random)</span>
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted flex items-center gap-2">
              hash_b{" "}
              <span className="flex items-center gap-1 text-green">
                <ArrowLeft size={12} /> completely different!
              </span>
            </code>
          </span>
        </div>
        <div className="mt-4">
          <p className="text-text-muted text-xs">
            {"//"} Salt is auto-generated — you don&apos;t write this
          </p>
          <span className="text-pink-400 text-xs md:text-sm">
            const <span className="text-accent5">salt</span>{" "}
            <span className="text-text-muted">=</span> await{" "}
            <span className="text-green">bcrypt.genSalt(10)</span>{" "}
            <span className="text-text-muted">
              {"//"}
              optional, for manual use
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

function SaltRound() {
  return (
    <div className="pb-12 mt-6 flex flex-col gap-2">
      <Heading label="02">saltRound/Cost Factor</Heading>
      <p className="flex flex-col gap-2 lg:w-[60%] font-syne">
        The saltRounds number controls how many times the password gets
        scrambled (encrypted) through the hashing algorithm. It&apos;s an
        exponent: 2^rounds iterations. More rounds = more secure, but slower.
      </p>
      <div className="flex flex-col gap-2 lg:w-[60%] font-syne">
        <h2 className="text-accent-hover">Analogy: The Smoothie Blender</h2>
        <p>You put fruit in the blender. That&apos;s 1 blend.</p>
        <ul className="list-disc ml-6">
          <li>
            saltRounds = 12 means the blender runs 4,096 times (because 2¹² =
            4,096). You get baby food. Impossible to get fruit chunks back.
          </li>
          <li>
            saltRounds = 5 means the blender runs 32 times. Still smooth, but
            maybe a few chunks left.
          </li>
        </ul>
        <span>More blending = harder to guess the original fruit.</span>
      </div>
      <div className="border p-2 md:w-full rounded-lg mt-4 flex flex-col gap-4 bg-stone-50 dark:bg-bg-card">
        <div className="flex flex-col gap-4 md:gap-3">
          <p className="text-sm text-text-muted">ITERATION PER SALT-ROUND</p>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            <p className="text-text-muted text-xs md:text-sm">rounds = 8</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-sm">
              256 iterations
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <span className="text-green text-xs md:text-sm">
              ~40ms — too fast
            </span>
          </span>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            <p className="text-text-muted text-xs md:text-sm">rounds = 10</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-sm">
              1,024 iterations
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <span className="text-accent5 text-xs md:text-sm">
              ~100ms — ✅ recommended
            </span>
          </span>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            <p className="text-text-muted text-xs md:text-sm">rounds = 12</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-sm">
              4,096 iterations
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <span className="text-accent4 text-xs md:text-sm">
              ~400ms — more secured
            </span>
          </span>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            <p className="text-text-muted text-xs md:text-sm">rounds = 16</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <code className="border border-border p-1 rounded-sm font-syne text-text-muted text-sm">
              65,536 iterations
            </code>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <span className="text-red-500 text-xs md:text-sm">
              ~25s ❌ too slow
            </span>
          </span>
        </div>
        <div className="flex flex-col gap-4 md:gap-2 mt-2">
          <p className="text-text-muted text-sm text-center md:text-start">
            WHAT HAPPENS INSIDE EACH ITERATION
          </p>
          <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center border rounded py-1 md:border-none md:rounded-0 md:py-0">
            <p className="text-text-muted text-xs md:text-sm ">round 1</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <p className="flex justify-center items-center gap-2 text-xs md:text-sm">
              <span className="text-accent5">&quot;myPassword123&quot;</span>
              <span>{<ArrowRight size={12} />}</span>
              <span>&quot;x7kP9m...&quot;</span>
            </p>
          </span>
          <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center border rounded py-1 md:border-none md:rounded-0 md:py-0">
            <p className="text-text-muted text-xs md:text-sm">round 2</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <p className="flex justify-center items-center gap-2 text-xs md:text-sm">
              <span>&quot;x7kP9m...&quot;</span>
              <span>{<ArrowRight className="hidden md:flex" size={12} />}</span>
              <span>&quot;m2qR4n....&quot;</span>
            </p>
          </span>
          <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center border rounded py-1 md:border-none md:rounded-0 md:py-0">
            <p className="text-text-muted text-xs md:text-sm">round 3</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <p className="flex justify-center items-center gap-2 text-xs md:text-sm">
              <span>&quot;m2qR4n...&quot;</span>
              <span>{<ArrowRight size={12} />}</span>
              <span>&quot;p9wL2k...&quot;</span>
            </p>
          </span>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-text-muted text-xs md:text-sm text-center md:text-start">
            {"//"} Last Iteration for saltRound(10): 1024 hashed string of
            &quot;myPassword123&quot;
          </p>
          <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
            <p className="text-accent4 text-xs md:text-sm">round 1024</p>
            {<ArrowRight className="hidden md:flex" size={12} />}
            {<ArrowDown className="md:hidden" size={12} />}
            <p className="flex justify-center items-center gap-2 text-xs md:text-sm">
              <span>&quot;??...&quot;</span>
              <span>{<ArrowRight className="hidden md:flex" size={12} />}</span>
              <span className="text-green">
                &quot;IjZAgcfl7p92ldGx...&quot;
              </span>
            </p>
          </span>
        </div>
      </div>
    </div>
  );
}

function FinalHash() {
  return (
    <section className="flex flex-col gap-2">
      <Heading label="03">The Final Hash — Anatomy</Heading>
      <p className="flex flex-col gap-2 lg:w-[60%] font-syne">
        The output of <code className="text-accent5">bcrypt.hash()</code> is a single string containing
        everything Bcrypt needs to verify a password later — the algorithm
        label, cost factor, salt, and the scrambled result all baked into one.
      </p>
      <div className="border p-2 md:w-full rounded-lg mt-4 flex flex-col gap-4 bg-stone-50 dark:bg-bg-card">
        <div className="flex flex-col gap-4 md:gap-3">
          <p className="text-sm text-text-muted">COMPLETE HASH OUTPUT</p>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            <code className="border border-border p-1 rounded-sm font-syne text-accent5 text-sm">
              $2b$
            </code>
            <code className="border border-border p-1 rounded-sm font-syne text-accent4 text-sm">
              10$
            </code>
            <code className="border border-border p-1 rounded-sm font-syne text-green text-sm">
              N9qo8uLOickgx2ZMRZoMye
            </code>
            <code className="border border-border p-1 rounded-sm font-syne text-red-500 text-sm">
              IjZAgcfl7p92ldGxad68LJZdL17lhWy
            </code>
          </span>
        </div>
        <div className="flex flex-col gap-4 md:gap-2 mt-2">
          <span className="flex flex-row gap-3 md:gap-2 items-center">
            <span className="w-3 h-3 bg-accent5 rounded" />
            <code className="border border-border p-1 rounded-sm font-syne text-accent5 text-sm">
              $2b$
            </code>
            <span className="text-accent5 text-xs md:text-sm">
              Algorithm (bcrypt)
            </span>
          </span>
          <span className="flex flex-row gap-3 md:gap-2 items-center">
            <span className="w-3 h-3 bg-accent4 rounded" />
            <code className="border border-border p-1 rounded-sm font-syne text-accent4 text-sm">
              10$
            </code>
            <span className="text-text-muted text-xs md:text-sm">
              Cost / saltRounds
            </span>
          </span>
          <span className="flex flex-row gap-3 md:gap-2 items-center">
            <span className="w-3 h-3 bg-green rounded" />
            <code className="border border-border p-1 rounded-sm font-syne text-green text-sm">
              N9qo8uLO...RZoMye
            </code>
            <span className="text-text-muted text-xs md:text-sm">
              Salt (22 chars)
            </span>
          </span>
          <span className="flex flex-row gap-3 md:gap-2 items-center">
            <span className="w-3 h-3 bg-red-400 rounded" />
            <code className="border border-border p-1 rounded-sm font-syne text-red-500 text-sm">
              IjZAgcfl...lhWy
            </code>
            <span className="text-text-muted text-xs md:text-sm">
              Scrambled password (31 chars)
            </span>
          </span>
        </div>
      </div>
      <div className="border p-2 md:w-full rounded-lg mt-4 flex flex-col gap-4 bg-stone-50 dark:bg-bg-card">
        <div className="flex flex-col gap-4 md:gap-3">
          <p className="text-sm text-text-muted">PUTTING IT ALL TOGETHER</p>
          <span className="flex flex-col md:flex-row gap-2 items-center">
            <code className="border border-border p-1 rounded-sm font-syne text-accent5 text-sm">
              &quot;myPassword123&quot;
            </code>
            <code className="border border-border p-1 rounded-sm font-syne text-accent4 text-sm">
              random salt
            </code>
            <code className="border border-border p-1 rounded-sm font-syne text-green text-sm">
              1024 iterations
            </code>
            <code className="border border-border p-1 rounded-sm font-syne text-red-500 text-sm">
              final hash
            </code>
          </span>
        </div>
        <div className="flex flex-col gap-4 md:gap-2 mt-2">
          <div className="mt-4 flex flex-col gap-2 w-full min-w-0">
            <span className="text-pink-400 text-xs md:text-sm">
              const <span className="text-accent5">hash</span>{" "}
              <span className="text-text-muted">=</span> await{" "}
              <span className="text-green">
                bcrypt.hash({<span className="text-accent5">password</span>},{" "}
                {<span className="text-accent4">10</span>})
              </span>{" "}
            </span>
            <span className="text-text-muted text-xs break-all">
              $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
            </span>
            <span className="text-text-muted text-xs font-syne">
              The hashed form above is what you want to save in your Database
              (DB)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
