import { useEffect, useState } from "react";
import {
  deleteProduct,
  getProducts,
  type Product,
} from "../services/productService";
import ProductView from "../views/ProductView";

const ProductContainer = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "No se pudieron cargar los productos";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar este producto?",
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.productoId !== id));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo eliminar el producto";
      setError(message);
    }
  };

  const handleEdit = (product: Product) => {
    alert(
      `Editar producto:\n\n` +
        `ID: ${product.productoId}\n` +
        `Nombre: ${product.nombre}\n` +
        `Precio venta: ${product.precioVenta}`,
    );
  };

  const handleAddProduct = () => {
    alert("Aquí puedes abrir el formulario o modal para añadir producto");
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  return (
    <ProductView
      products={products}
      loading={loading}
      error={error}
      onReload={() => void loadProducts()}
      onDelete={handleDelete}
      onEdit={handleEdit}
      onAddProduct={handleAddProduct}
    />
  );
};

export default ProductContainer;
