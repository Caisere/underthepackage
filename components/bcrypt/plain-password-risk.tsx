import Image from "next/image";
import { Heading } from "../typography/heading";
// import bcryptFlowImage from '/bcryptFlow1.png'

export function PlainPasswordRisk () {
  return (
    <section className="flex flex-col gap-3 pb-12 border-b border-stone-300 dark:border-stone-800">
      <Heading>Why Is Storing Plain Passwords a Huge Problem?</Heading>
      <div className="flex flex-col gap-4">
        <p className="text-accent2">
          Real-Life Analogy: The Apartment Building Mailboxes
        </p>
        <span>
          Imagine you manage an apartment building with 1,000 tenants. Each
          tenant has a mailbox with a key.
        </span>
        <ul className="list-disc ml-4 flex flex-col gap-2 justify-baseline lg:w-[60%] font-syne ">
          <li className="">
            Storing Plain Passwords = You keep a master notebook in the lobby
            (Reception) that lists:
            <div className="border p-4 md:w-[80%] rounded-lg mt-4 flex flex-col gap-3 bg-stone-50 dark:bg-bg-card">
              <span>
                Apartment 1:{" "}
                <code className="border border-border p-1 rounded-sm text-sm font-syne text-accent2">
                  Key #123
                </code>
              </span>
              <span>
                Apartment 2:{" "}
                <code className="border border-border p-1 rounded-sm text-sm font-syne text-accent5">
                  Key #456
                </code>
              </span>
              <span>
                Apartment 3:{" "}
                <code className="border border-border p-1 rounded-sm text-sm font-syne text-accent3">
                  Key #789
                </code>
              </span>
            </div>
          </li>
          <li>
            The Breach: A thief walks into the lobby (Reception), steals the
            notebook, and now has every single apartment key.
          </li>
          <li>
            The Disaster:
            <ul className="list-decimal ml-4">
              <li>The thief empties every mailbox immediately</li>
              <li>
                Worse: Most people use the same key for their car, office, and
                safety deposit box. (Your App, their Email, Bank App)
              </li>
              <li>Now the thief can break into all of those too</li>
            </ul>
          </li>
        </ul>
        <div className="relative w-full h-40">
          <Image
            src="/bcryptFlow1.png"
            alt="workflow 1"
            fill
            className="object-contain"
          />
        </div>
        <p className="text-[16px] font-syne">
          This is exactly what happens when hackers steal plain text passwords.
          They don&apos;t just access one account—they try that same password on
          Gmail, banking, social media, and work accounts.
        </p>
        <p className="text-[16px] font-syne">
          This happens because humans reuse passwords. A breach in one small
          website can lead to user&apos;s bank account being drained.
        </p>
      </div>
    </section>
  );
}