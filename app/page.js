import Image from "next/image";
import Link from "next/link";
import back2 from "@/public/back2.webp";

export default function Home() {
  return (
    <main className="relative w-full h-full min-h-[calc(100vh-112px)]"> 
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <h1 className="text-8xl mb-10 tracking-tight font-normal">
          Welcome to our store
        </h1>
        <Link
          href="/products"
          className="
            bg-gray-900 px-8 py-6 text-emerald-400 text-lg font-semibold rounded-lg
            transition-all duration-200
            hover:bg-gray-800 hover:text-white hover:shadow-lg hover:shadow-emerald-300/30
            active:bg-gray-700 active:text-white active:shadow-inner
            focus:outline-none
          "
        >
          Explore our products
        </Link>
      </div>
    </main>
  );
}
