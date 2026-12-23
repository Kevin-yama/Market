import CustomButton from "../components/CustomButton";
import PaymentPanel from "../components/PaymentPanel";
import type { Product } from "../services/productService";

interface cliente {
  clienteId: number;
  nombre: string;
  correo: string;
  telefono: string;
}

interface usuario {
  usuarioId: number;
  nombre: string;
  correo: string;
}

interface SalesViewProps {
  products: Product[];
  loading: boolean;
  error: string;
  onReload: () => void;
  onDelete: (id: number) => void;
  onEdit: (product: Product) => void;
  onAddProduct: () => void;
  clientes?: cliente[];
  usuarios?: usuario[];
}

const SalesView = ({
  products,
  clientes,
  usuarios,
  loading,
  error,
  onReload,
  onDelete,
  onEdit,
  onAddProduct,
}: SalesViewProps) => {
  return (
    <>
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label">Cliente</label>
          <select
            className="form-select"
            value={usuarios.clienteId}
            onChange={(e) =>
              setClienteId(e.target.value ? Number(e.target.value) : "")
            }
          >
            <option value="">Sin cliente</option>
            {clientes.map((cliente) => (
              <option key={cliente.clienteId} value={cliente.clienteId}>
                {cliente.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Usuario</label>
          <select
            className="form-select"
            value={usuarioId}
            onChange={(e) =>
              setUsuarioId(e.target.value ? Number(e.target.value) : "")
            }
          >
            <option value="">Seleccione usuario</option>
            {usuarios.map((usuario) => (
              <option key={usuario.usuarioId} value={usuario.usuarioId}>
                {usuario.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Fecha venta</label>
          <input
            type="datetime-local"
            className="form-control"
            value={fechaVenta}
            onChange={(e) => setFechaVenta(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Método de pago</label>
          <select
            className="form-select"
            value={metodoPago}
            onChange={(e) => setMetodoPago(e.target.value)}
          >
            <option value="EFECTIVO">Efectivo</option>
            <option value="TRANSFERENCIA">Transferencia</option>
            <option value="TARJETA">Tarjeta</option>
            <option value="MIXTO">Mixto</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="REGISTRADA">Registrada</option>
            <option value="PAGADA">Pagada</option>
            <option value="ANULADA">Anulada</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Observación</label>
          <input
            type="text"
            className="form-control"
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
            placeholder="Observación de la venta"
          />
        </div>
      </div>
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white fw-bold d-flex justify-content-between align-items-center">
          <span>Lista de Productos vendidos</span>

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
      {products.length > 0 && (
        <div className="row mt-4 align-items-start">
          <div className="col-md-12 d-flex justify-content-md-end mt-3 mt-md-0">
            <div style={{ width: "100%", maxWidth: "100%" }}>
              <PaymentPanel total={150} titulo="Total de ventas" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SalesView;
