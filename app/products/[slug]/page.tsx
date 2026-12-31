//"use cache"

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LoaderIcon, ArrowLeftIcon, StarIcon, Icon, CalendarIcon, UserIcon, ExternalLinkIcon } from "lucide-react";
import { getFeaturedProducts, getProductBySlug } from "@/lib/products/product-select";
import Link from "next/link";
import SectionHeader from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";
import VotingButtons from "@/components/products/voting-buttons";
import { Button, buttonVariants } from "@/components/ui/button";

export const instant = false;

export const generateStaticParams = async () => {
    const products = await getFeaturedProducts();
    return products.map((product) => ({
        slug: product.slug.toString(),
    }))
}

export default async function Product({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const product = await getProductBySlug(slug);
    // Product fields can be deconstructed like so:
    // { name, description,.. } = product;

    if (!product) {
        notFound();
    }
    return (
        /* <Suspense
            fallback={
                <div className="wrapper flex items-center gap-2">
                    Loading...
                    <LoaderIcon className="size-4 animate-spin" />
                </div>
            }
        > */
            <div className="py-16">
                <div className="wrapper">
                    <Link
                        href="/explore"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
                    >
                        <ArrowLeftIcon className="size-4"/>
                        Back to explore
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="flex items-start gap-6">
                                <div className="flex-1 min-w-0">
                                    <div className="mb-6">
                                        <SectionHeader
                                            title={product.name}
                                            icon={StarIcon}
                                            description={product.tagline ?? ""}
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {product.tags?.map((tag) => (
                                            <Badge key={tag} variant="secondary">{product.tags}</Badge>
                                        ))}
                                    </div>
                                </div>    
                            </div>

                            <div className="prose prose-neutral dark:prose-invert max-w-none">
                                <h2 className="text-xl font-semibold mb-4">About</h2>
                                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                            </div>
                            <div className="border rounded-lg p-6 bg-primary/10">
                                <h2 className="text-lg font-semibold mb-4">Product detail</h2>

                                <div className="space-y-3">
                                    {[
                                        {
                                            label: "Launched: ",
                                            value: new Date(
                                                product.createdAt?.toISOString() ?? ""
                                            ).toLocaleDateString(),
                                            icon: CalendarIcon,
                                        },
                                        {
                                            label: "Submitted by: ",
                                            value: product?.submittedBy,
                                            icon: UserIcon,
                                        },
                                    ].map(({ label, value, icon: Icon }) => (
                                        <div key={label} className="flex items-center gap-3 text-sm">
                                            {Icon && <Icon className="size-4 text-muted-foreground" />}
                                            <span className="text-muted-foreground">{label}</span>
                                            <span className="font-medium">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 space-y-4">
                                <div className="border rounded-lg p-6 bg-background">
                                    <div className="text-center mb-6">
                                        <p className="text-sm text-muted-foreground mb-2">Support this product</p>
                                        <VotingButtons
                                            hasVoted={false}
                                            voteCount={product.voteCount}
                                            productId={product.id}
                                        />
                                    </div>
                                    {product.voteCount > 100 && (
                                        <div className="pt-6 border-t">
                                            <Badge className="w-full justify-center py-2">
                                                Featured product
                                            </Badge>
                                        </div>
                                    )}
                                </div>
                                {product.websiteUrl && (
                                    <a
                                        href={product.websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={buttonVariants({ className: "w-full size-4 rounded-lg" })}
                                    >
                                        Visit website
                                        <ExternalLinkIcon className="size-4 ml-2" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        /* </Suspense> */
    )
}