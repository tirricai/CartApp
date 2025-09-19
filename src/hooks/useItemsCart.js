import { useEffect, useReducer, useState } from "react";
import { itemsReducer } from "../reducer/itemsReducer";

export const useItemsCart = () => {
  const initialItems = JSON.parse(sessionStorage.getItem("cart")) || [];

  const [cartItems, dispatch] = useReducer(itemsReducer, initialItems);
  const [isCartPreviewVisible, setIsCartPreviewVisible] = useState(false);

  const total = cartItems.reduce(
    (accumulator, currentItem) =>
      accumulator + currentItem.product.price * currentItem.quantity,
    0
  );

  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handlerAddProducts = (product) => {
    const hasItem = cartItems.find((i) => i.product.id === product.id);
    if (hasItem) {
      dispatch({
        type: "UpdateQuantityProductCart",
        payload: product,
      });
    } else {
      dispatch({
        type: "AddProductCart",
        payload: product,
      });
    }
    setIsCartPreviewVisible(true);
  };

  const handlerDeleteProduct = (id) => {
    dispatch({
      type: "DecrementQuantity",
      payload: id,
    });
  };

  const handlerClosePreview = () => {
    setIsCartPreviewVisible(false);
  };

  return {
    cartItems,
    handlerAddProducts,
    handlerDeleteProduct,
    total,
    isCartPreviewVisible,
    handlerClosePreview,
  };
};
