import { Heading } from "../typography/heading";

export function BcryptWrongChoice() {
    return (
        <section className="font-syne flex flex-col gap-6 border-b pb-12 border-stone-300 dark:border-stone-800">
            <div className="flex flex-col gap-2">
                <Heading>
                    When Bcrypt Is the Wrong Tool
                </Heading>
                <p>
                    Bcrypt is excellent at one specific job. Outside of that job, it&apos;s the wrong choice and knowing the difference matters.
                </p>
            </div>
            <div className='flex flex-col gap-4'>
              <div className="flex flex-col gap-2 max-w-full sm:max-w-[90%] w-full sm:w-[80%] md:w-[50%]">
                <h1 className='text-lg font-bold text-accent5'>
                  01 — When you need to retrieve the original value
                </h1>
                <p>Bcrypt is a one-way hash. There is no decrypt. If you need to store something and read it back later, maybe an API key, a token, a secret, bcrypt can&apos;t help you. You want encryption not hashing. Encryption is reversible. Hashing is not. These are different tools for different problems.</p>
              </div>
              <div className="flex flex-col gap-2 max-w-full sm:max-w-[90%] w-full sm:w-[80%] md:w-[50%] self-end">
                <h1 className='text-lg font-bold text-accent5'>
                 02 — When speed is a requirement
                </h1>
                <p>Bcrypt is intentionally slow. That&apos;s a feature for passwords, but a bug for everything else. If you&apos;re hashing thousands of API keys, webhook secrets, or session tokens at high throughput, bcrypt will become a bottleneck fast. Use a fast, secure algorithm like SHA-256 (with HMAC) instead.</p>
              </div>
              <div className="flex flex-col gap-2 max-w-full sm:max-w-[90%] w-full sm:w-[80%] md:w-[50%]">
                <h1 className='text-lg font-bold text-accent5'>
                  03 — When you&apos;re hashing non-secret data
                </h1>
                <p>If what you&apos;re hashing isn&apos;t a secret, like generating a unique ID from a filename, or fingerprinting a request, bcrypt is massive overkill. The cost factor that protects passwords just adds unnecessary latency here. Use a fast hash function instead.</p>
              </div>
            </div>
          <p className='text-text-muted text-sm sm:text-lg text-center w-full sm:w-[60%] mx-auto'>The rule is simple: bcrypt is for passwords. For everything else, ask what the data actually needs — reversibility, speed, or uniqueness — and pick accordingly.</p>
        </section>
    )
}