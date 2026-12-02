import React, { useState } from 'react';
import { Producto } from '../types';

interface ProductosProps {
    productos: Producto[];
    irADetalle: (prod: Producto) => void;
    anadirAlCarrito: (prod: Producto) => void;
}

export default function Productos({ productos, irADetalle, anadirAlCarrito }: ProductosProps) {
    const [textoInput, setTextoInput] = useState<string>('');
    const [consultaBusqueda, setConsultaBusqueda] = useState<string>('');
    const [paginaActual, setPaginaActual] = useState<number>(1);
    const productoPorPagina = 6;

    const manejarBusqueda = (e: React.FormEvent) => {
        e.preventDefault();
        setConsultaBusqueda(textoInput.trim());
        setPaginaActual(1);
    };




}
