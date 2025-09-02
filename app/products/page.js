import ProductsList from "@/app/_components/ProductsList";
import { Suspense } from "react";
import Spinner from "@/app/_components/Spinner";
export default function ProductsPage() {
    
    return (
        <div className="bg-black min-h-screen px-8 py-10">
            <h1 className="text-4xl font-extrabold text-emerald-400 mb-8 text-center">Our Products</h1>
            <Suspense fallback={<Spinner />}>
                <ProductsList />
            </Suspense>
        </div>
    );
}
