import { useState } from 'react';
import productosData from './data/productos.json';
import { Producto, ItemCarrito, PaginaActual } from './types';
import Navbar from './components/Navbar';
import Inicio from './components/Inicio';
import Productos from './components/Productos';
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
}