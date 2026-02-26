import { ArrowDown, ArrowRight } from "lucide-react";
import { Heading } from "../typography/heading";

export function BcryptCompare() {
  return (
    <section className="font-syne flex flex-col gap-6 border-b pb-12 border-stone-300 dark:border-stone-800">
      <div className="flex flex-col gap-2">
        <Heading>What Happened During User Login</Heading>
        <p>
          Hashing password with Bcrypt is a one-way transformation. (The
          original password cannot be reversed or recovered from the hashed
          value){" "}
        </p>
        <span>
          How does bcrypt now handle user’s password during login after they’ve
          signed up for the application?
        </span>
      </div>
      <div>
        <p className="text-sm">
          Bcrypt uses a function called{" "}
          <code className="text-accent5 border p-1 rounded">
            bcrypt.compare()
          </code>
          . The{" "}
          <code className="text-accent5 border p-1 rounded">
            bcrypt.compare()
          </code>{" "}
          take in two parameters. The password the user input during login and
          the hashed password from the Database (DB) created during
          registration.
        </p>
        <div className="border p-4 lg:w-[80%] rounded-lg mt-4 flex flex-col gap-3 bg-stone-50 dark:bg-bg-card">
          <span className="text-pink-400 text-sm md:text-sm">
            const <span className="text-accent5">isTheSamePassword</span>{" "}
            <span className="text-text-muted">=</span> await{" "}
            <span className="text-green">
              bcrypt.compare({<span className="text-accent5">password</span>},{" "}
              {<span className="text-accent4">hashedPasswordFromDB</span>})
            </span>{" "}
          </span>

          <span>
            password = <code className="text-green text-sm">myPassword123</code>
          </span>
          <span>
            hashedPasswordFromDB ={" "}
            <code className="text-accent2 text-sm break-all">
              $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
            </code>
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <Heading>Verifying — How bcrypt.compare() Works</Heading>
        <p>
          When a user logs in, Bcrypt doesn&apos;t hash the input (the password
          provided during login) and compare strings blindly. Instead, it
          extracts the <span>salt</span> and the{" "}
          <span>saltRound (Cost Factor)</span> from the stored hash, re-hashes
          the provided password during login using that same <span>salt</span>{" "}
          and the <span>saltRound (Cost Factor)</span>, and checks if the
          results match.
        </p>
        <div className="flex justify-center w-full md:w-[60%] lg:w-[50%] mx-auto text-center mt-4 italic text-sm md:text-[16px] leading-7 ">
          &quot;Remember, same input, through the same process with the same
          ingredients (value) will provide same output. This is where the Salt
          (The Encoded Random Number generated from the user&apos;s computer
          makes the different). Because, even if all user&apos;s uses same
          saltRound (Cost Factor), and some user&apos;s uses same password, the
          Random Number will always be different for each user&quot;
        </div>

        <div className="border p-4 w-full lg:w-[90%] rounded-lg mt-4 flex flex-col gap-3 bg-stone-50 dark:bg-bg-card">
          <p className="text-sm text-text-muted">Verification Flow</p>
          <div>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <code className="text-green border p-1 text-sm text-center rounded-sm">
                stored hash
              </code>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <code className="text-accent5 border p-1 text-sm text-center rounded-sm">
                extract salt and saltRound
              </code>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <code className="text-accent4 border p-1 text-sm text-center rounded-sm">
                hash input with the extracted salt and saltRound
              </code>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <code className="text-accent5 border p-1 text-sm text-center rounded-sm">
                compare result with stored hash
              </code>
            </span>
          </div>
          <div className="flex flex-col gap-4 md:gap-3">
            <p className="text-text-muted">
              <span>stored hash = </span>
              <span className="text-green break-all">
                $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
              </span>
            </p>
            <p className="text-text-muted">
              <span>extract salt and cost factor = </span>
              <span className="text-accent-hover">
                N9qo8uLOickgx2ZMRZoMye
              </span>{" "}
              & <span className="text-accent4">$10</span>
            </p>
            <p className="text-text-muted">
              <span>re-hash input: </span>
              <span className="text-accent2">
                {"myPassword123"} + N9qo8uLOickgx2ZMRZoMye + $10 ={" "}
              </span>
              <span className="text-green break-all">
                $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
              </span>
            </p>
            <p className="text-text-muted">
              <span>compare stored Hash and Newly Hash: </span>
              <span>
                <span className="text-accent-hover font-semibold break-all">
                  $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
                </span>
                <span className="mx-2 font-extrabold">:</span>
                <span className="text-accent5 font-semibold break-all">
                  $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
                </span>
              </span>
            </p>
          </div>
          <div className="">
            <p className="text-sm text-text-muted mb-2 md:mb-0">
              CORRECT PASSWORD
            </p>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <code className="text-green bg-green/20 border p-1 text-sm text-center rounded-sm">
                <span>myPassword123</span> <span>+</span>{" "}
                <span>extract salt and saltRound</span>
              </code>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <code className="text-text-muted border p-1 text-sm text-center rounded-sm">
                same hash
              </code>
              <code className="text-green bg-green/20 border p-1 text-sm text-center rounded-sm">
                ✅ true
              </code>
            </span>
          </div>
          <div>
            <p className="text-sm text-text-muted mb-2 md:mb-0">
              WRONG PASSWORD
            </p>
            <span className="flex flex-col md:flex-row gap-3 md:gap-2 items-center">
              <code className="text-red-400 bg-red-400/20 border p-1 text-sm text-center rounded-sm">
                <span>wrongPassword</span> <span>+</span>{" "}
                <span>extract salt and saltRound</span>
              </code>
              {<ArrowRight className="hidden md:flex" size={12} />}
              {<ArrowDown className="md:hidden" size={12} />}
              <code className="text-text-muted border p-1 text-sm text-center rounded-sm">
                different hash
              </code>
              <code className="text-red-400 bg-red-400/20  border p-1 text-sm text-center rounded-sm">
                ❌ false
              </code>
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-pink-400 text-sm md:text-sm">
              const <span className="text-accent5">isTheSamePassword</span>{" "}
              <span className="text-text-muted">=</span> await{" "}
              <span className="text-green">
                bcrypt.compare({<span className="text-accent5">password</span>},{" "}
                {<span className="text-accent4">hashedPasswordFromDB</span>})
              </span>{" "}
            </span>
            <span className="text-pink-400 text-sm">
              if <span className="text-accent5">(</span> isTheSamePassword{" "}
              <span className="text-accent5">) </span>
              <span className="text-green">
                {"{"}
                <span>{"//"} Login Successfully</span> {"}"}
              </span>{" "}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
