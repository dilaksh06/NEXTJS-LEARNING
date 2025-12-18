import Image from "next/image";
import ProductGrid from "./components/product/ProductGrid";

export default function Home() {
  return (
    // <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">

      <ProductGrid/>
     
    </div>
  );
}
