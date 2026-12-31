import { products } from "@/db/schema"
import { InferSelectModel } from "drizzle-orm"

export type TFormState = {
    success: boolean;
    message: string;
    errors?: Record<string, string[]>;
}

export type TProduct = InferSelectModel<typeof products>