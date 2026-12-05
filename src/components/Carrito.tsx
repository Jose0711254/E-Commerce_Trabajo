import { ItemCarrito, PaginaActual } from '../types';

interface CarritoProps {
    carrito: ItemCarrito[];
    setPagina: (p: PaginaActual) => void;
    cambiarCantidad: (idProducto: number, cambio: number) => void;
    eliminarDelCarrito: (idProducto: number, nombreProducto: string) => void;
    vaciarCarrito: () => void;
    precioTotal: number;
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

  }