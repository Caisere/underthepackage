import { BcryptCompare } from "@/components/bcrypt/bcrypt-compare";
import { BcryptFooter } from "@/components/bcrypt/bcrypt-footer";
import { BcryptHero } from "@/components/bcrypt/bcrypt-hero";
import { BcryptProblemSolution } from "@/components/bcrypt/bcrypt-problem-solution";
import { CompletePicture } from "@/components/bcrypt/complete-picture";
import { HowBcryptWork } from "@/components/bcrypt/how-bcrypt-work";
import { PlainPasswordRisk } from "@/components/bcrypt/plain-password-risk";
import {Metadata} from "next";

export const metadata:Metadata = {
  title: "UnderThePackage || Bcrypt",
  description: "The page that explains how Bcrypt works under the hood",
};

function Page() {
  return (
    <main className="px-12 mx-auto py-2 flex flex-col gap-8 md:gap-16 w-full">
      <BcryptHero />
      <BcryptProblemSolution />
      <PlainPasswordRisk />
      <HowBcryptWork />
      <BcryptCompare />
      <CompletePicture />
      <BcryptFooter />
    </main>
  );
}

export default Page;
