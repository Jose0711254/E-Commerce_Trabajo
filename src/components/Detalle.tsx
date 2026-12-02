import { Producto, PaginaActual } from '../types';

interface DetalleProps {
    producto: Producto;
    setPagina: (p: PaginaActual) => void;
    anadirAlCarrito: (prod: Producto) => void;
}

export default function Detalle({ producto, setPagina, anadirAlCarrito }: DetalleProps) {
    return (
        <div>
            <button className='btn btn-outline-secondary mb-3' onClick={() => setPagina('productos')}>
                ← Volver al listado de productos
            </button>

            <div className='card shadow-sm'>
                <div className='card-body p-4'>
                    <div className='row g-4'>
                        <div className='col-12 col-md-5'>
                            <img src={producto.imagen} alt={producto.nombre} className='detalle-img shadow-sm' />
                        </div>
                        <div className='col-12 col-md-7'>
                            <span className='badge bg-primary mb-2'>{producto.plataforma}</span>
                            <h1 className='h2 fw-bold'>{producto.nombre}</h1>
                            <p className='fs-3 fw-bold text-success my-3'>{producto.precio.toFixed(2)} €</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}