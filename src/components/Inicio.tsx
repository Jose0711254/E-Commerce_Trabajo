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
                            <div className="d-flex align-items-center gap-2 mt-3">
                                <a
                                    href="https://x.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-red-social"
                                    aria-label="X / Twitter"
                                    title="X / Twitter"
                                >
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.instagram.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-red-social"
                                    aria-label="Instagram"
                                    title="Instagram"
                                >
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                                        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://www.facebook.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-red-social"
                                    aria-label="Facebook"
                                    title="Facebook"
                                >
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                                        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div className="mapa-container">
                            <iframe
                                title="Ubicación de la tienda en Calle Gran Vía 45, Madrid"
                                src="https://www.google.com/maps?q=Calle+Gran+V%C3%ADa+45,+28013+Madrid&output=embed"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}