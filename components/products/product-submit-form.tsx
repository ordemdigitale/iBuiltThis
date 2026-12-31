"use client";

import { useActionState } from "react";
import { FormField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { Loader2Icon, SparklesIcon } from "lucide-react";
import { addProductAction } from "@/lib/products/product-actions";
import { TFormState } from "@/types";
import { cn } from "@/lib/utils"

const initialState: TFormState = {
    success: false,
    message: "",
    errors: undefined,
}

export default function ProductSubmitForm() {
    const [state, formAction, isPending] = useActionState<TFormState, FormData>(
        async (prevState, formData) =>
            (await addProductAction(prevState, formData)) as TFormState,
        initialState,
    );
  const { success, message, errors   } = state;

  return (
    <form className="space-y-2" action={formAction}>
        {message && (
            <div
                className={cn(
                    "p-4 rounded-lg border",
                    success
                        ? "bg-primary/10 border-primary text-primary"
                        : "bg-destructive/10 border-destructive text-destructive"
                )}
                role="alert"
                aria-live="polite"
            >
                {message}
            </div>
        )}
        <FormField
            id="name"
            label="Product name"
            name="name"
            placeholder="My awesome product"
            required
            onChange={() => {}}
            error={errors?.name ?? []}
        />
        <FormField
            id="slug"
            label="Slug"
            name="slug"
            placeholder="my-awesome-product"
            required
            onChange={() => {}}
            error={errors?.slug ?? []}
            helperText="URL-friendly version of your product name"
        />
        <FormField
            id="tagline"
            label="Tagline"
            name="tagline"
            placeholder="A brief, catchy description"
            required
            onChange={() => {}}
            error={errors?.tags ?? []}
        />
        <FormField
            id="description"
            label="Description"
            name="description"
            placeholder="Tell us more about your product..."
            required
            onChange={() => {}}
            error={errors?.description ?? []}
            textarea
        />
        <FormField
            id="websiteUrl"
            label="Website URL"
            name="websiteUrl"
            placeholder="https://yourproduct.com"
            required
            onChange={() => {}}
            error={errors?.websiteUrl ?? []}
            helperText="Enter your product's website or landing page"
        />
        <FormField
            id="tags"
            label="Tags"
            name="tags"
            placeholder="AI, Productivity, SaaS"
            required
            onChange={() => {}}
            error={errors?.tags ?? []}
            helperText="Coma-separated tags (e.g., AI, SaaS, Productivity)"
        />

        <Button type="submit" size="lg" className="w-full cursor-pointer">
            {isPending ? (
                <Loader2Icon className="size-4 animate-spin" />
            ) : (
                <>
                    <SparklesIcon className="size-4" />
                    Submit your product
                </>
            )}
        </Button>
    </form>
  )
}
