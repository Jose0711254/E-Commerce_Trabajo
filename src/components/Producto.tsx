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

    const limpiarBusqueda = () => {
        setTextoInput('');
        setConsultaBusqueda('');
        setPaginaActual(1);
    };

    const productosFiltrados = productos.filter((p) => {
        if (!consultaBusqueda) return true;
        const texto = consultaBusqueda.toLowerCase();
        return p.nombre.toLowerCase().includes(texto) || p.descripcion.toLowerCase().includes(texto);
    })

    const totalPaginas = Math.ceil(productosFiltrados.length / productoPorPagina) || 1;
    const indiceInicio = (paginaActual - 1) * productoPorPagina;
    const productosPaginados = productosFiltrados.slice(indiceInicio, indiceInicio + productoPorPagina);

    const renderPaginacion = () => {
        if (totalPaginas <= 1) return null;
        const numeros = Array.from({ length: totalPaginas }, (_, i) => i + 1);

        return (
            <nav aria-label='Paginación de productos' className='my-3'>
                <ul className='pagination justify-content-center mb-0'>
                    <li className={`page-item ${paginaActual === 1 ? 'disabled' : ''}`}>
                        <button className='page-link' onClick={() => setPaginaActual(paginaActual - 1)}>Anterior</button>
                    </li>
                    {numeros.map((num) => (
                        <li key={num} className={`page-item ${paginaActual === num ? 'active' : ''}`}>
                            <button className='page-link' onClick={() => setPaginaActual(num)}>{num}</button>
                        </li>
                    ))}
                    <li className={`page-item ${paginaActual === totalPaginas ? 'disabled' : ''}`}>
                        <button className='page-link' onClick={() => setPaginaActual(paginaActual + 1)}>Siguiente</button>
                    </li>
                </ul>
            </nav >
        );
    };



    return
}
