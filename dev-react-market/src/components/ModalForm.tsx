import { useEffect, useMemo, useState } from "react";

export interface SaleClientOption {
  clienteId: number;
  nombre: string;
}

export interface SaleUserOption {
  usuarioId: number;
  nombre: string;
}

export interface SaleProductOption {
  productoId: number;
  nombre: string;
  precioVenta: number;
}

export interface SaleDetailPayload {
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface SalePayload {
  clienteId: number | null;
  usuarioId: number;
  fechaVenta: string;
  subtotal: number;
  impuesto: number;
  descuento: number;
  total: number;
  estado: string;
  metodoPago: string;
  observacion: string;
  detalles: SaleDetailPayload[];
}

interface SaleModalProps {
  show: boolean;
  onClose: () => void;
  onSave: (payload: SalePayload) => void;
  clientes: SaleClientOption[];
  usuarios: SaleUserOption[];
  productos: SaleProductOption[];
}

interface SaleDetailRow {
  rowId: number;
  productoId: number | "";
  cantidad: number;
  precioUnitario: number;
}

const getNowLocalDateTime = (): string => {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
};

const SaleModal = ({
  show,
  onClose,
  onSave,
  clientes,
  usuarios,
  productos,
}: SaleModalProps) => {
  const [impuesto, setImpuesto] = useState<number>(0);
  const [descuento, setDescuento] = useState<number>(0);
  const [estado, setEstado] = useState<string>("REGISTRADA");
  const [metodoPago, setMetodoPago] = useState<string>("EFECTIVO");
  const [observacion, setObservacion] = useState<string>("");
  const [error, setError] = useState<string>("");

  const [details, setDetails] = useState<SaleDetailRow[]>([
    {
      rowId: 1,
      productoId: "",
      cantidad: 1,
      precioUnitario: 0,
    },
  ]);

  useEffect(() => {
    if (!show) return;

    setClienteId("");
    setUsuarioId("");
    setFechaVenta(getNowLocalDateTime());
    setImpuesto(0);
    setDescuento(0);
    setEstado("REGISTRADA");
    setMetodoPago("EFECTIVO");
    setObservacion("");
    setError("");
    setDetails([
      {
        rowId: 1,
        productoId: "",
        cantidad: 1,
        precioUnitario: 0,
      },
    ]);
  }, [show]);

  const detailRowsWithSubtotal = useMemo(() => {
    return details.map((row) => ({
      ...row,
      subtotal: Number((row.cantidad * row.precioUnitario).toFixed(2)),
    }));
  }, [details]);

  const subtotal = useMemo(() => {
    return Number(
      detailRowsWithSubtotal
        .reduce((acc, row) => acc + row.subtotal, 0)
        .toFixed(2),
    );
  }, [detailRowsWithSubtotal]);

  const total = useMemo(() => {
    return Number((subtotal + impuesto - descuento).toFixed(2));
  }, [subtotal, impuesto, descuento]);

  const addDetailRow = () => {
    setDetails((prev) => [
      ...prev,
      {
        rowId: Date.now(),
        productoId: "",
        cantidad: 1,
        precioUnitario: 0,
      },
    ]);
  };

  const removeDetailRow = (rowId: number) => {
    setDetails((prev) => {
      if (prev.length === 1) return prev;
      return prev.filter((row) => row.rowId !== rowId);
    });
  };

  const updateDetailRow = (
    rowId: number,
    field: keyof SaleDetailRow,
    value: string | number,
  ) => {
    setDetails((prev) =>
      prev.map((row) => {
        if (row.rowId !== rowId) return row;

        const updatedRow = {
          ...row,
          [field]: value,
        };

        if (field === "productoId") {
          const selectedProduct = productos.find(
            (p) => p.productoId === Number(value),
          );

          if (selectedProduct) {
            updatedRow.precioUnitario = selectedProduct.precioVenta;
          }
        }

        return updatedRow;
      }),
    );
  };

  const handleSave = () => {
    setError("");

    if (!usuarioId) {
      setError("Debes seleccionar un usuario.");
      return;
    }

    const validDetails = detailRowsWithSubtotal.filter(
      (row) =>
        row.productoId !== "" && row.cantidad > 0 && row.precioUnitario >= 0,
    );

    if (validDetails.length === 0) {
      setError("Debes agregar al menos un producto válido.");
      return;
    }

    const hasInvalidProduct = validDetails.some((row) => !row.productoId);
    if (hasInvalidProduct) {
      setError("Todos los detalles deben tener un producto seleccionado.");
      return;
    }

    const payload: SalePayload = {
      clienteId: clienteId === "" ? null : Number(clienteId),
      usuarioId: Number(usuarioId),
      fechaVenta,
      subtotal,
      impuesto,
      descuento,
      total,
      estado,
      metodoPago,
      observacion: observacion.trim(),
      detalles: validDetails.map((row) => ({
        productoId: Number(row.productoId),
        cantidad: Number(row.cantidad),
        precioUnitario: Number(row.precioUnitario),
        subtotal: Number(row.subtotal),
      })),
    };

    onSave(payload);
  };

  if (!show) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex={-1} role="dialog">
        <div
          className="modal-dialog modal-xl modal-dialog-scrollable"
          role="document"
        >
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Registrar venta</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>

            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <hr className="my-4" />

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="mb-0">Detalle de productos</h6>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={addDetailRow}
                >
                  <i className="bi bi-plus-circle me-1"></i>
                  Añadir línea
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th style={{ minWidth: "260px" }}>Producto</th>
                      <th style={{ width: "120px" }}>Cantidad</th>
                      <th style={{ width: "160px" }}>Precio unitario</th>
                      <th style={{ width: "160px" }}>Subtotal</th>
                      <th style={{ width: "90px" }}>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailRowsWithSubtotal.map((row) => (
                      <tr key={row.rowId}>
                        <td>
                          <select
                            className="form-select"
                            value={row.productoId}
                            onChange={(e) =>
                              updateDetailRow(
                                row.rowId,
                                "productoId",
                                e.target.value ? Number(e.target.value) : "",
                              )
                            }
                          >
                            <option value="">Seleccione producto</option>
                            {productos.map((producto) => (
                              <option
                                key={producto.productoId}
                                value={producto.productoId}
                              >
                                {producto.nombre}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td>
                          <input
                            type="number"
                            min="1"
                            className="form-control"
                            value={row.cantidad}
                            onChange={(e) =>
                              updateDetailRow(
                                row.rowId,
                                "cantidad",
                                Number(e.target.value),
                              )
                            }
                          />
                        </td>

                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            className="form-control"
                            value={row.precioUnitario}
                            onChange={(e) =>
                              updateDetailRow(
                                row.rowId,
                                "precioUnitario",
                                Number(e.target.value),
                              )
                            }
                          />
                        </td>

                        <td>
                          <input
                            type="number"
                            className="form-control"
                            value={row.subtotal}
                            readOnly
                          />
                        </td>

                        <td className="text-center">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeDetailRow(row.rowId)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <hr className="my-4" />

              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Subtotal</label>
                  <input
                    type="number"
                    className="form-control"
                    value={subtotal}
                    readOnly
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label">Impuesto</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="form-control"
                    value={impuesto}
                    onChange={(e) => setImpuesto(Number(e.target.value))}
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label">Descuento</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="form-control"
                    value={descuento}
                    onChange={(e) => setDescuento(Number(e.target.value))}
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label">Total</label>
                  <input
                    type="number"
                    className="form-control fw-bold"
                    value={total}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onClose}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-success"
                onClick={handleSave}
              >
                Guardar venta
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show"></div>
    </>
  );
};

export default SaleModal;
