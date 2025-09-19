import PropTypes from "prop-types";
import { Navigate, Route, Routes } from "react-router-dom";
import { CartView } from "../components/CartView";
import { CatalogView } from "../components/CatalogView";

export const CartRoutes = ({
  handlerAddProducts,
  cartItems,
  total,
  handlerDeleteProduct,
}) => {
  return (
    <Routes>
      <Route
        path="catalog"
        element={<CatalogView handler={handlerAddProducts} />}
      />
      <Route
        path="cart"
        element={
          cartItems.length > 0 ? (
            <CartView
              items={cartItems}
              deleteItem={handlerDeleteProduct}
              total={total}
            />
          ) : (
            <div className="alert alert-info">El carrito está vacío</div>
          )
        }
      />

      <Route path="/" element={<Navigate to={"catalog"}></Navigate>}></Route>
    </Routes>
  );
};
CartRoutes.propTypes = {
  handlerAddProducts: PropTypes.func.isRequired,
  cartItems: PropTypes.arrayOf(
    PropTypes.shape({
      product: PropTypes.object.isRequired,
      quantity: PropTypes.number.isRequired,
    })
  ).isRequired,
  total: PropTypes.number.isRequired,
  handlerDeleteProduct: PropTypes.func.isRequired,
};
