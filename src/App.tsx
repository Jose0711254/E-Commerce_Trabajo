import { useState } from 'react';
import productosData from './data/productos.json';
import { Producto, ItemCarrito, PaginaActual } from './types';
import Navbar from './components/Navbar';
import Inicio from './components/Inicio';
import Productos from './components/Producto';
import Detalle from './components/Detalle';
import Carrito from './components/Carrito';
import './App.css';



export default function App() {
    const [pagina, setPagina] = useState<PaginaActual>('inicio');
    const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
    const [carrito, setCarrito] = useState<ItemCarrito[]>([]);

    const productos: Producto[] = productosData;

    const irADetalle = (prod: Producto) => {
        setProductoSeleccionado(prod);
        setPagina('detalle');
        window.scrollTo(0, 0);
    };

    const anadirAlCarrito = (prod: Producto) => {
        setCarrito((anterior) => {
            const existe = anterior.find((item) => item.producto.id === prod.id);
            if (existe) {
                return anterior.map((item) =>
                    item.producto.id === prod.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            }
            return [...anterior, { producto: prod, cantidad: 1 }];
        });
        alert(`¡"${prod.nombre}" se ha añadido al carrito!`);
    };

    const cambiarCantidad = (idProducto: number, cambio: number) => {
        setCarrito((anterior) =>
            anterior.map((item) =>
                item.producto.id === idProducto
                    ? { ...item, cantidad: Math.max(1, item.cantidad + cambio) }
                    : item
            )
        );
    };

    const eliminarDelCarrito = (idProducto: number, nombreProducto: string) => {
        if (window.confirm(`¿Estás seguro de que quieres eliminar "${nombreProducto}" del carrito?`)) {
            setCarrito((anterior) => anterior.filter((item) => item.producto.id !== idProducto));
        }
    };

    const vaciarCarrito = () => {
        if (window.confirm('¿Estás seguro de que deseas vaciar todos los productos del carrito?')) {
            setCarrito([]);
        }
    };

    const totalUnidadesCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const precioTotalCarrito = carrito.reduce((acc, item) => acc + item.producto.precio * item.cantidad, 0);

    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar pagina={pagina} setPagina={setPagina} totalUnidades={totalUnidadesCarrito} />

            <main className="container my-4 flex-grow-1">
                {pagina === 'inicio' && (
                    <Inicio productos={productos} setPagina={setPagina} irADetalle={irADetalle} />
                )}

                {pagina === 'productos' && (
                    <Productos productos={productos} irADetalle={irADetalle} anadirAlCarrito={anadirAlCarrito} />
                )}

                {pagina === 'detalle' && productoSeleccionado && (
                    <Detalle producto={productoSeleccionado} setPagina={setPagina} anadirAlCarrito={anadirAlCarrito} />
                )}{pagina === 'carrito' && (
                    <Carrito
                        carrito={carrito}
                        setPagina={setPagina}
                        cambiarCantidad={cambiarCantidad}
                        eliminarDelCarrito={eliminarDelCarrito}
                        vaciarCarrito={vaciarCarrito}
                        precioTotal={precioTotalCarrito}
                    />
                )}
            </main>

            <footer className="bg-dark text-white text-center py-3 mt-auto">
                <div className="container small">
                    © 2026 GameShop DAW - Aplicación Web con React, TypeScript y Bootstrap 5
                </div>
            </footer>
        </div>
    );
}