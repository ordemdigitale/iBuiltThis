"use cache";

import SectionHeader from "@/components/common/section-header";
import { StarIcon, ArrowRightIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "@/components/products/product-card";

import { getFeaturedProducts } from "@/lib/products/product-select";

/* const featuredProducts = [
    {
        id: 1,
        name: "ParityKit",
        description: "A toolkit for creating parity products",
        tags: ["SaaS", "Pricing", "Global"],
        votes: 615,
        isFeatured: true,
    },
    {
        id: 2,
        name: "Modern ful stack Nextjs course",
        description: "Learn to build production-ready apps",
        tags: ["Nextjs", "Fullstack", "Course"],
        votes: 123,
        isFeatured: false,
    },
] */

export default async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <section className="py-20 bg-muted/20">
        <div className="wrapper">
            <div className="flex items-center justify-between mb-8">
                <SectionHeader
                    title="Featured Today"
                    icon={StarIcon}
                    description="Top picks from our community this week"
                />
                <Link
                    href="/explore"
                    className={buttonVariants({ variant: "outline", className: "hidden sm:flex" })}>
                    View All
                    <ArrowRightIcon className="size-4" />
                </Link>
            </div>

            <div className="grid-wrapper">
                {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
        </div>
    </section>
  )
}
