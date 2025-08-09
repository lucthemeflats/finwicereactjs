import { useContextElement } from "@/context/Context";

export default function AddtoCart({ product }) {
  const { addProductToCart, isAddedToCartProducts } = useContextElement();
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        if (product.id) {
          addProductToCart(product.id);
        }
      }}
      className="tf-btn bg-on-suface-container style-3 text-center w-full"
    >
      <span>
        {isAddedToCartProducts(product.id) ? "Already Added" : "Add to Cart"}
      </span>
    </a>
  );
}
