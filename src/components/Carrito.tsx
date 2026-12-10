import { ItemCarrito, PaginaActual } from '../types';

interface CarritoProps {
  carrito: ItemCarrito[];
  setPagina: (p: PaginaActual) => void;
  cambiarCantidad: (idProducto: number, cambio: number) => void;
  eliminarDelCarrito: (idProducto: number, nombreProducto: string) => void;
  vaciarCarrito: () => void;
  precioTotal: number;
  finalizarCompra: () => void;
}

export default function Carrito({
  carrito,
  setPagina,
  cambiarCantidad,
  eliminarDelCarrito,
  vaciarCarrito,
  precioTotal,
}: CarritoProps) {
  return (
    <div>
      <h1 className="h2 mb-4">🛒 Tu Carrito de Compra</h1>

      {carrito.length === 0 ? (
        <div className="alert alert-info text-center p-4">
          <p className="mb-3 fs-5">Tu carrito está vacío en este momento.</p>
          <button className="btn btn-primary" onClick={() => setPagina('productos')}>
            Ir a ver productos
          </button>
        </div>
      ) : (
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Producto</th>
                    <th>Precio ud.</th>
                    <th className="text-center">Cantidad</th>
                    <th>Subtotal</th>
                    <th className="text-end">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {carrito.map((item) => (
                    <tr key={item.producto.id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={item.producto.imagen}
                            alt={item.producto.nombre}
                            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                            className="rounded"
                          />
                          <div>
                            <div className="fw-bold">{item.producto.nombre}</div>
                            <small className="text-muted">{item.producto.plataforma}</small>
                          </div>
                        </div>
                      </td>
                      <td>{item.producto.precio.toFixed(2)} €</td>
                      <td className="text-center">
                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => cambiarCantidad(item.producto.id, -1)}
                            disabled={item.cantidad <= 1}
                          >
                            -
                          </button>
                          <span className="btn btn-light disabled fw-bold text-dark">{item.cantidad}</span>
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => cambiarCantidad(item.producto.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="fw-bold">{(item.producto.precio * item.cantidad).toFixed(2)} €</td>
                      <td className="text-end">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => eliminarDelCarrito(item.producto.id, item.producto.nombre)}
                        >
                          🗑️ Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center border-top pt-3 mt-3 gap-3">
              <button className="btn btn-danger" onClick={vaciarCarrito}>Vaciar todo el carrito</button>
              <div className="d-flex align-items-center gap-4">
                <div className="fs-4">
                  Precio Total: <strong className="text-primary">{precioTotal.toFixed(2)} €</strong>
                </div>
                <button className="btn btn-success btn-lg" onClick={() => alert('¡Pedido realizado con éxito! (Simulación)')}>
                  Finalizar Compra
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}