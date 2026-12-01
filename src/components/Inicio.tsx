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

            <div className='car shadow-sm'>
                <div className='card-body p-4'>
                    <div className='row g-4 align-items-center'>
                        <div className='col-12 col-md-6'>
                            <h3 className="h4 mb-3">📍 Dónde estamos y Contacto</h3>
                            <p className="mb-2"><strong>Dirección física (Ficticia):</strong> Calle Gran Vía 45, 28013 Madrid</p>
                            <p className="mb-2"><strong>Teléfono de atención:</strong> +34 910 123 456</p>
                            <p className="mb-2"><strong>Correo electrónico:</strong> contacto@gameshop-daw.es</p>
                            <p className="mb-3"><strong>Horario:</strong> Lunes a Sábado de 10:00 a 21:00</p>
                            <div className='d-flex gap-2'>
                                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-dark">X / Twitter</a>
                                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-danger">Instagram</a>
                                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary">Facebook</a>
                            </div>
                        </div>
                        <div className='col-12 col-md-6 mapa-container'>
                            <iframe
                                title='Ubicación de la tienda'
                                src="https://www.google.com/maps?udm&fvr=1&pvq=CgwvZy8xMmhuN3Rwc2I&vet=10CAAQoqAOahcKEwiA3dPgr7OYAxUAAAAAHQAAAAAQIw..i&cs=1&um=1&ie=UTF-8&fb=1&gl=es&sa=X&ftid=0xd2e7da094ee2a9b:0xea19f5ca5fc56f71"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}