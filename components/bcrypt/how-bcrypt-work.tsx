import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Heading } from "../typography/heading";

export function HowBcryptWork() {
  return (
    <section className="flex flex-col gap-3 pb-12 border-b border-b-border-light">
      <Heading>How Bcrypt Prevent This!</Heading>
      <p>
        Bcrpt takes user&apos;s{" "}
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
      <span>But wait 🤔</span>{" "}
      <span>What is Salt and saltRound/Cost Fastor?</span>
      {/* Salt */}
      <div>
        <Heading>Salt</Heading>
        <p>
          Before hashing, bcrypt generates a cryptographically secure random
          salt (usually binary- 0 & 1) using your OS&apos;s random number
          generator. It collects unpredictable system noise (CPU timing, memory
          states) to produce 16 random bytes, then encodes them into 22
          characters.
        </p>
        <div>
          <p>Generate Random bytes</p>
          <ul>
            <li>
              Bcrypt asks the user&apos;s system for 16 random bytes using a
              cryptographically secure Random Number Generator
            </li>
            <li>These bytes are raw binary data, not letters or numbers</li>
          </ul>
        </div>
        <div>
          <p>Encode the bytes</p>
          <ul>
            <li>
              Since we can&apos;t store raw binary easily in a string, bcrypt
              encodes the bytes using its modified Base64.
            </li>
            <li>
              The result of the encoding is a text-safe string consisting of:
              <ul>
                <li>Uppercase letters (A-Z)</li>
                <li>Lowercase letters (a-z)</li>
                <li>Numbeers (0-9)</li>
                <li>. and /</li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="border p-4 md:w-full rounded-lg mt-4 flex flex-col gap-4">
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
            <p>Why Random?</p>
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
      {/* saltRound */}
      <div>
        <Heading>saltRound/Cost Factor</Heading>
        <p>
          The saltRounds number controls how many times the password gets
          scrambled (encrypted) through the hashing algorithm. It&apos;s an
          exponent: 2^rounds iterations. More rounds = more secure, but slower.
        </p>
        <div>
          <h2>Analogy: The Smoothie Blender</h2>
          <p>You put fruit in the blender. That&apos;s 1 blend.</p>
          <ul className="list-disc">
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
        <div className="border p-2 md:w-full rounded-lg mt-4 flex flex-col gap-4">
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
                ~100ms — ✅ recommened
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
                ~400ms — more secure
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
                ~25s ❌ too slowt
              </span>
            </span>
          </div>
          <div className="flex flex-col gap-4 md:gap-2 mt-2">
            <p className="text-text-muted text-sm text-center md:text-start">
              WHAT HAPPENS INSIDE EACH ITERATION
            </p>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <p>round 1</p>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <p className="flex justify-center items-center gap-2">
                <span className="text-accent5">&quot;myPassword123&quot;</span>
                <span>{<ArrowRight size={12} />}</span>
                <span>&quot;x7kP9m...&quot;</span>
              </p>
            </span>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <p>round 2</p>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <p className="flex justify-center items-center gap-2">
                <span>&quot;x7kP9m...&quot;</span>
                <span>
                  {<ArrowRight className="hidden md:flex" size={12} />}
                </span>
                <span>&quot;m2qR4n....&quot;</span>
              </p>
            </span>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <p>round 3</p>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <p className="flex justify-center items-center gap-2">
                <span>&quot;m2qR4n...&quot;</span>
                <span>{<ArrowRight size={12} />}</span>
                <span>&quot;p9wL2k...&quot;</span>
              </p>
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <p className="text-text-muted text-sm text-center md:text-start">
              {"//"} Last Iteration for saltRound(10): 1024 hashed string of
              &quot;myPassword123&quot;
            </p>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <p className="text-accent4">round 1024</p>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <p className="flex justify-center items-center gap-2">
                <span>&quot;??...&quot;</span>
                <span>
                  {<ArrowRight className="hidden md:flex" size={12} />}
                </span>
                <span className="text-green">&quot;IjZAgcfl7p92ldGx...&quot;</span>
              </p>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
