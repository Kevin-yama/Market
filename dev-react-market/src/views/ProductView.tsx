import type { Product } from "../services/productService";

interface ProductViewProps {
  products: Product[];
  loading: boolean;
  error: string;
  onReload: () => void;
  onDelete: (id: number) => void;
  onEdit: (product: Product) => void;
  onAddProduct: () => void;
}

const ProductView = ({
  products,
  loading,
  error,
  onReload,
  onDelete,
  onEdit,
  onAddProduct,
}: ProductViewProps) => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white fw-bold d-flex justify-content-between align-items-center">
        <span>Lista de Productos</span>

        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={onReload}
            disabled={loading}
          >
            {loading ? "Cargando..." : "Recargar"}
          </button>
        </div>
      </div>

      <div
        className="card-body p-0"
        style={{
          maxHeight: "400px",
          overflowY: "auto",
        }}
      >
        {loading ? (
          <div className="text-center p-4 text-muted">
            Cargando productos...
          </div>
        ) : error ? (
          <div className="text-center p-4 text-danger">{error}</div>
        ) : products.length === 0 ? (
          <div className="text-center p-4 text-muted">No hay productos</div>
        ) : (
          <ul className="list-group list-group-flush">
            {products.map((product) => (
              <li
                key={product.productoId}
                className="list-group-item d-flex justify-content-between align-items-center"
                style={{ transition: "0.2s" }}
              >
                <div>
                  <div className="fw-semibold">{product.nombre}</div>
                  <small className="text-muted">
                    ${Number(product.precioVenta).toLocaleString("es-CO")}
                  </small>
                  <div>
                    <small className="text-secondary">
                      Categoría:{" "}
                      {product.categoria?.nombre ||
                        product.categoria?.categoriaId}
                    </small>
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => onEdit(product)}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDelete(product.productoId)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ProductView;
