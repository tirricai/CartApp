import PropTypes from "prop-types";
import { useEffect } from "react";

export const CartView = ({ items, deleteItem, total }) => {
  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(items));
  });

  const onDeleteProduct = (id) => {
    deleteItem(id);
  };
  return (
    <div className="my-4 w-50">
      <h3>Carro de compras</h3>
      <table className="table table-hover table-stripped">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Total</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            return (
              <tr key={item.product.id}>
                <td>{item.product.name}</td>
                <td>{item.product.price}</td>
                <td>{item.quantity}</td>
                <td>{item.quantity * item.product.price}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => onDeleteProduct(item.product.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" className="text-end fw-bold">
              Total
            </td>
            <td colSpan="2" className="text-start fw-bold">
              {total}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

CartView.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
      }).isRequired,
      quantity: PropTypes.number.isRequired,
    })
  ).isRequired,
  deleteItem: PropTypes.func.isRequired,
  total: PropTypes.number.isRequired,
};
