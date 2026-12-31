/* React Button asChild Error: https://share.google/aimode/NLOfoNCKDPqfPQitT */

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowRightIcon, EyeIcon, RocketIcon, SparklesIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import StatsCard from "@/components/landing-page/stats-card";

const LiveBadge = () => {
    return (
        <Badge variant="outline" className="px-4 py-2 mb-8 text-sm backdrop-blur-sm bg-white/10 border-white/20">
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-muted-foreground">Join thousands of developers sharing their work</span>
        </Badge>
    )
}

const statsData = [
    {
        icon: RocketIcon, value: "3.3k+", label: "Projects shared"
    },
    {
        icon: UsersIcon, value: "11k+", label: "Active creators", hasBorder: true
    },
    {
        icon: EyeIcon, value: "42k+", label: "Monthly visitors"
    },
]

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-[#1e3a8a] to-[#2563eb] text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="wrapper">
                <div className="flex flex-col items-center justify-center text-center lg:py-24 py-12">
                    <LiveBadge />
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-5xl">
                        Share what you&apos;ve built, <br/>Discover what&apos;s launching
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                        A community platform for developers to showcase their projects,
                        get feedback, and connect with other like-minded individuals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-16">
                        <Link
                            href="/submit"
                            className={buttonVariants({ size: "lg", className: "text-base px-8 shadow-lg" })}>
                            <SparklesIcon className="size-5" />
                            Share your project
                        </Link>

                        <Link
                            href="/explore"
                            className={buttonVariants({ variant: "secondary", size: "lg", className: "text-base px-8 shadow-lg" })}>
                            Explore projects
                            <ArrowRightIcon className="size-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-2xl w-full mx-auto">
                    {statsData.map((stat) => (
                        <StatsCard
                            key={stat.label}
                            {...stat}
                        />
                    ))}
                    </div>
                </div>
            </div>
        </section>
    )
}