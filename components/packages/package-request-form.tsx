"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Spinner } from "../ui/spinner";
import { toast } from "sonner";

const FormSchema = z.object({
  name: z.string().min(1, {message: 'Name is required'}),
  email: z.string().email({ message: "Invalid email address" }),
  packageName: z
    .string()
    .min(2, { message: "Package Name must be at least 2 characters" }),
});

type RequestFormType = z.infer<typeof FormSchema>;

// type ResendResponseType = {
//   status: string,
//   message: string
// }

export function PackageRequestForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<RequestFormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      packageName: "",
      name: ""
    },
  });

  async function handlePackageRequest(requestData: RequestFormType) {
    try {

      const {name, email, packageName} = requestData

      if(!name && !email && !packageName) {
        return
      }

      // const response = await fetch('/api/emails', {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json"
      //   },
      //   body: JSON.stringify({name, email, packageName})
      // })

      // if (!response.ok) {
      //   toast.error('failed to send')
      //   return
      // }

      // const data = await response.json()

      // toast.success(data.message);

      await new Promise((res) => setTimeout(res, 3000));

      toast.success(
        `Request Submitted Successfully. Thank You! We'll notify you through ${requestData.email} once the package is available`,
      );

      // add request functionality

      reset();
    } catch (error) {
      return error
    }

  }

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="">
            Request Package
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(handlePackageRequest)}
          >
            <DialogHeader>
              <DialogTitle className="text-accent4">
                Request Package
              </DialogTitle>
              <DialogDescription className="text-xs">
                If there are any packages you think you need to better
                understand how things work under the hood, feel free to request
                them, we’ll be happy to help.
              </DialogDescription>
            </DialogHeader>

            <FieldGroup className="mt-4">
              <FieldSet>
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Full Name"
                    {...register("name")}
                  />
                  {errors?.name && (
                    <p className="text-xs text-red-400">
                      {errors?.name.message}
                    </p>
                  )}
                  {/* <FieldDescription className="text-xs text-text-muted">
                    Your Email is requested for proper notification when the
                    package is available.
                  </FieldDescription> */}
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="text"
                    placeholder="underthepackage@package.dev"
                    {...register("email")}
                  />
                  {errors?.email && (
                    <p className="text-xs text-red-400">
                      {errors?.email.message}
                    </p>
                  )}
                  <FieldDescription className="text-xs text-text-muted">
                    Your Email is requested for proper notification when the
                    package is available.
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="packageName">Package Name</FieldLabel>
                  <Input
                    id="packageName"
                    type="text"
                    placeholder="Bcrypt"
                    {...register("packageName")}
                  />
                  {errors?.packageName && (
                    <p className="text-xs text-red-400">
                      {errors?.packageName.message}
                    </p>
                  )}
                </Field>
              </FieldSet>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button
                  variant="destructive"
                  type="button"
                  className="cursor-pointer"
                >
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                className="bg-accent4 text-text-muted hover:bg-accent-hover transition-colors duration-300 cursor-pointer"
                variant="outline"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Spinner /> <span>Submitting</span>
                  </span>
                ) : (
                  "Submit"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}