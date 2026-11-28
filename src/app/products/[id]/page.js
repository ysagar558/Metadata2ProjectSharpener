async function getProduct(id) {
  const response = await fetch(
    `https://dummyjson.com/products/${id}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
}

// Dynamic metadata
export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  return {
    title: product
      ? `${product.title} - Products Store`
      : "Product Not Found - Products Store",

    description: product
      ? product.description
      : "Product details are unavailable.",
  };
}

// Product details page
export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <div>
      <h1>{product.title}</h1>

      <p>Product ID: {product.id}</p>

      <p>{product.description}</p>

      <h3>Price: ${product.price}</h3>

      <img
        src={product.thumbnail}
        alt={product.title}
        width="200"
      />
    </div>
  );
}