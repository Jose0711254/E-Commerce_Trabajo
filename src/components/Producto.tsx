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


    return (
        <div>
            <h1 className="h2 mb-3">Catálogo de Productos</h1>
            <form onSubmit={manejarBusqueda} className="card card-body shadow-sm mb-4">
                <div className="row g-2">
                    <div className="col-12 col-md-8">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar por nombre o descripción (ej. Mario, RPG, mundo abierto...)"
                            value={textoInput}
                            onChange={(e) => setTextoInput(e.target.value)}
                        />
                    </div>
                    <div className="col-12 col-md-4 d-flex gap-2">
                        <button type="submit" className="btn btn-primary flex-grow-1">🔍 Buscar</button>
                        {consultaBusqueda && (
                            <button type="button" className="btn btn-outline-secondary" onClick={limpiarBusqueda}>Limpiar</button>
                        )}
                    </div>
                </div>
                {consultaBusqueda && (
                    <div className="mt-2 small text-muted">
                        Mostrando resultados para: <strong>"{consultaBusqueda}"</strong> ({productosFiltrados.length} encontrados)
                    </div>
                )}
            </form>

            {renderPaginacion()}

            {productosPaginados.length === 0 ? (
                <div className="alert alert-warning text-center my-4">
                    No se han encontrado productos que coincidan con tu búsqueda.
                </div>
            ) : (
                <div className="row g-4 my-1">
                    {productosPaginados.map((prod) => (
                        <div key={prod.id} className="col-12 col-sm-6 col-lg-4">
                            <div className="card card-producto shadow-sm">
                                <img src={prod.imagen} alt={prod.nombre} className="card-img-top card-img-producto" />
                                <div className="card-body card-producto-body">
                                    <span className="badge bg-secondary align-self-start mb-2">{prod.plataforma}</span>
                                    <h5 className="card-title">{prod.nombre}</h5>
                                    <p className="card-text text-muted small flex-grow-1">{prod.descripcion}</p>
                                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                                        <span className="fs-5 fw-bold text-primary">{prod.precio.toFixed(2)} €</span>
                                        <div className="d-flex gap-2">
                                            <button className="btn btn-outline-secondary btn-sm" onClick={() => irADetalle(prod)}>Detalles</button>
                                            <button className="btn btn-primary btn-sm" onClick={() => anadirAlCarrito(prod)}>+ Carrito</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {renderPaginacion()}
        </div>
    );
}
