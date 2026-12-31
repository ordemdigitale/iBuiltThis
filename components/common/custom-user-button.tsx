"use client";

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"
import { BuildingIcon, Building2Icon } from "lucide-react"
import Link from "next/link";
import { Button } from "../ui/button";

export default function CustomUserButton() {
    return (
        <UserButton>
            <UserButton.UserProfilePage
                label="Organizations"
                labelIcon={<BuildingIcon className="size-4"/>}
                url="organization"
            >
                <div className="p-4">
                    <h2>Manage Organization</h2>
                    <OrganizationSwitcher
                        hidePersonal={true}
                        afterCreateOrganizationUrl={"/submit"}
                        afterSelectPersonalUrl={"/submit"}
                        appearance={{
                            elements: {
                                rootBox: "w-full"
                            }
                        }}
                    />
                </div>
            </UserButton.UserProfilePage>

            <UserButton.UserProfilePage
                label="Admin"
                labelIcon={<Building2Icon className="size-4"/>}
                url="/admin"
            >
                <h2>Admin panel</h2>
                <Link href="/admin" className="w-full justify-start">
                    <Button size="default" className="w-full justify-start">
                        Go to admin panel
                    </Button>
                </Link>
            </UserButton.UserProfilePage>
        </UserButton>
    )
}