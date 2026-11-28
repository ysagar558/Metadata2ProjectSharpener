import Link from "next/link";

export const metadata = {
  title: "Products Store - Products List",
  description: "Explore all available products in our store.",
};

export default function ProductsPage() {
  return (
    <div>
      <h1>Products List</h1>

      <ul>
        <li>
          <Link href="/products/1">Product 1</Link>
        </li>

        <li>
          <Link href="/products/2">Product 2</Link>
        </li>

        
        <li>
          <Link href="/products/3">Product 3</Link>
        </li>
      </ul>
    </div>
  );
}