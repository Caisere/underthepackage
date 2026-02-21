import { BcryptCompare } from "@/components/bcrypt/bcrypt-compare";
import { BcryptHero } from "@/components/bcrypt/bcrypt-hero";
import { BcryptProblemSolution } from "@/components/bcrypt/bcrypt-problem-solution";
import { HowBcryptWork } from "@/components/bcrypt/how-bcrypt-work";
import { PlainPasswordRisk } from "@/components/bcrypt/plain-password-risk";

export const metadata = {
  title: "UnderThePackage || Bcrypt",
  description: "The page that explains how Bcrypt works under the hood",
};

function Page() {
  return (
    <main className="px-12 mx-auto py-2 flex flex-col gap-16 w-full">
      <BcryptHero />
      <BcryptProblemSolution />
      <PlainPasswordRisk />
      <HowBcryptWork />
      <BcryptCompare />
    </main>
  );
}

export default Page;
