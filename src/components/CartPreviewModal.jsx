import PropTypes from "prop-types";

export const CartPreviewModal = ({ items, total, onClose, deleteItem }) => {
  return (
    <div
      className="card text-white bg-dark mb-3"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "300px",
        zIndex: 1050,
      }}
    >
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0">Vista Previa del Carrito</h5>
        <button
          type="button"
          className="btn-close btn-close-white"
          onClick={onClose}
        ></button>
      </div>
      <div className="card-body">
        <ul className="list-group list-group-flush">
          {items.map((item) => (
            <li
              key={item.product.id}
              className="list-group-item d-flex justify-content-between align-items-center text-white bg-dark"
            >
              <span>{item.product.name}</span>
              <span className="badge bg-primary rounded-pill">
                {item.quantity}
              </span>
              <button
                className="btn btn-danger btn-sm ms-2"
                onClick={() => deleteItem(item.product.id)}
              >
                x
              </button>
            </li>
          ))}
        </ul>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <h5 className="mb-0">Total:</h5>
          <h5 className="mb-0 text-success">${total.toFixed(2)}</h5>
        </div>
      </div>
    </div>
  );
};

CartPreviewModal.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      product: PropTypes.object.isRequired,
      quantity: PropTypes.number.isRequired,
    })
  ).isRequired,
  total: PropTypes.number.isRequired,
  onClose: PropTypes.func.isRequired,
  deleteItem: PropTypes.func.isRequired,
};
