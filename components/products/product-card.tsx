import Link from "next/link";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { ChevronUpIcon, ChevronDownIcon, StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { InferSelectModel } from "drizzle-orm";
import { products } from "@/db/schema"
import VotingButtons from "./voting-buttons";

type TProduct = InferSelectModel<typeof products>;

export default function ProductCard({
    product
}: {
    product: TProduct
}) {
  const hasVoted = false;
  return (
    <Link href={`/products/${product.slug}`}>
        <Card className="group card-hover hover:bg-primary-foreground/10 border-solid border-gray-400 min-h-[200px]">
            <CardHeader className="flex-1">
                <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                {product.name}
                            </CardTitle>
                            {product.voteCount > 100 && (
                                <Badge className="gap-1 bg-primary text-primary-foreground">
                                    <StarIcon className="size-3 fill-current" />
                                    Featured
                                </Badge>
                            )}
                        </div>
                        <CardDescription>{product.description}</CardDescription>
                    </div>
                    {/* Voting buttons */}
                    {/* <div className="flex flex-col items-center gap-1 shrink-0">
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            className={cn(
                                "h-8 w-8 text-primary",
                                hasVoted
                                ? "bg-primary/10 text-primary hover:bg-primary/10"
                                : "hover:bg-primary/10 hover:text-primary"
                            )}
                        >
                            <ChevronUpIcon className="size-5" />
                        </Button>
                        <span className="text-sm font-semibold transition-colors text-foreground">{product.voteCount}</span>
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            className={cn(
                                "h-8 w-8 text-primary",
                                hasVoted
                                ? "hover:text-destructive"
                                : "opacity-50 cursor-not-allowed"
                            )}
                        >
                            <ChevronDownIcon className="size-5" />
                        </Button>
                    </div> */}
                    <VotingButtons
                        hasVoted={hasVoted}
                        voteCount={product.voteCount}
                        productId={product.id}
                    />
                </div>
                    
            </CardHeader>
            <CardFooter>
                <div className="flex items-center gap-2">
                    {product.tags?.map((tag) => (
                        <Badge variant="secondary" key={tag}>
                            {tag}
                        </Badge>
                    ))}
                </div>
            </CardFooter>
        </Card>
    </Link>
  )
}
