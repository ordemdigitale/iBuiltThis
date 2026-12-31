"use server";

import { db } from "@/db";
import { products } from "@/db/schema";
import { TProduct } from "@/types";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const approveProductAction = async (productId: TProduct["id"]) => {
    try {
        await db
            .update(products)
            .set({ status: "approved", approvedAt: new Date() })
            .where(eq(products.id, productId))
        
        revalidatePath("/admin");

        return {
            success: true,
            message: "Product approved successfully",
        };
    } catch (error) {
        console.log(error);
        return {
            success: false,
            message: "Failed to approve product",
        };
    }
};

export const rejectProductAction = async (productId: TProduct["id"]) => {
    try {
        await db
            .update(products)
            .set({ status: "rejected" })
            .where(eq(products.id, productId))
            
        revalidatePath("/admin");

        return {
            success: true,
            message: "Product rejected successfully",
        };
    } catch (error) {
        console.log(error);
        return {
            success: false,
            message: "Failed to reject product",
        };
    }
};