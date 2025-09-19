import { CartPreviewModal } from "./components/CartPreviewModal";
import { Navbar } from "./components/Navbar";
import { useItemsCart } from "./hooks/useItemsCart";
import { CartRoutes } from "./routes/CartRoutes";

export const CartApp = () => {
  const {
    cartItems,
    handlerAddProducts,
    handlerDeleteProduct,
    total,
    isCartPreviewVisible,
    handlerClosePreview,
  } = useItemsCart();

  return (
    <>
      <Navbar></Navbar>
      <div className="container">
        <CartRoutes
          cartItems={cartItems}
          handlerAddProducts={handlerAddProducts}
          handlerDeleteProduct={handlerDeleteProduct}
          total={total}
        ></CartRoutes>
      </div>
      {isCartPreviewVisible && (
        <CartPreviewModal
          items={cartItems}
          total={total}
          onClose={handlerClosePreview}
          deleteItem={handlerDeleteProduct}
        />
      )}
    </>
  );
};
