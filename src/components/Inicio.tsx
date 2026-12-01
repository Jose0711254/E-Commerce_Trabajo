import { Producto, PaginaActual } from '../types';

interface InicioProps {
    productos: Producto[];
    setPagina: (p: PaginaActual) => void;
    irADetalle: (prod: Producto) => void;
}

export default function Inicio({ productos, setPagina, irADetalle }: InicioProps) {
    const productosDestacados = productos.filter((p) => p.destacado);

    return (
        <div>
            <div className="hero-tienda text-center shadow-sm">
                <h1 className="display-5 fw-bold">Bienvenido a GameShop DAW</h1>
                <p className="lead mx-auto" style={{ maxWidth: '700px' }}>
                    Tu tienda especializada en videojuegos físicos y digitales para PlayStation,
                    Nintendo Switch, Xbox y PC. Envíos en 24 horas y garantía total.
                </p>
                <button className="btn btn-light btn-lg fw-semibold mt-2"
                    onClick={() => setPagina('productos')}
                >
                    Ver todo el catálogo
                </button>
            </div>

            <h2 className="mb-3 border-bottom pb-2">⭐ Productos Destacados</h2>
            <div className="row g-4 mb-5">
                {productosDestacados.map((prod) => (
                    <div key={prod.id} className='col-12 col-sm-6 col-lg-4'>
                        <div className='card card-producto shadow-sm'>
                            <img src={prod.imagen} alt={prod.nombre} className='card-img-top card-img-producto' />
                            <div className='card-body car-producto-body'>
                                <span className='badge bg-secondary align-self-start mb-2'>{prod.plataforma}</span>
                                <h5 className='card-title'>{prod.nombre}</h5>
                                <p className='card-text text-muted small flex-grow-1'>{prod.descripcion}</p>
                                <div className='d-flex justify-content-between align-items-center mt-3 pt-2 border-top'>
                                    <span className='fs-5 fw-bold text-primary'>{prod.precio.toFixed(2)} €</span>
                                    <button className="btn btn-outline-primary btn-sm" onClick={() => irADetalle(prod)}>
                                        Ver detalle
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}