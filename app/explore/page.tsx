"use cache";

import SectionHeader from "@/components/common/section-header"
import { CompassIcon } from "lucide-react"
import ProductExplorer from "@/components/products/product-explorer"
import { getAllProducts } from "@/lib/products/product-select"

export default async function ExplorePage() {
  const products = await getAllProducts();

  return (
    <div className="py-20">
        <div className="wrapper">
            <div className="mb-12">
                <SectionHeader
                    title="Explore all products"
                    icon={CompassIcon}
                    description="Browse and discover amazing projects"
                />
            </div>
            <ProductExplorer products={products} />
        </div>
    </div>
  )
}
