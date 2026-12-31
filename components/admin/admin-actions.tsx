"use client";

import { Button } from "@/components/ui/button";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import { approveProductAction, rejectProductAction } from "@/lib/admin/admin-actions";
import { TProduct } from "@/types";

export default function AdminActions({
    status,
    productId,
}: {
    status: string;
    productId: TProduct["id"];
}) {
    const handleApprove = async () => {
        await approveProductAction(productId);
    };
    
    const handleReject = async () => {
        await rejectProductAction(productId);
    };

    return (
        <div className="space-y-2">
            <div className="flex gap-2">
                {status === "pending" && (
                    <>
                        <Button
                            variant="outline"
                            className="hover:cursor-pointer"
                            onClick={handleApprove}
                        >
                            <CheckCircleIcon className="size-4" />
                            Approve
                        </Button>
                        <Button
                            variant="destructive"
                            className="hover:cursor-pointer"
                            onClick={handleReject}
                        >
                            <XCircleIcon className="size-4" />
                            Reject
                        </Button>
                    </>
                )}
            </div>
        </div>
    )
}
