import { PaginaActual } from '../types';

interface NavbarProps {
    pagina: PaginaActual;
    setPagina: (p: PaginaActual) => void;
    totalUnidades: number;
}

export default function Navbar({ pagina, setPagina, totalUnidades }: NavbarProps) {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
            <div className="container">
                <button
                    className="navbar-brand btn btn-link text-decoration-none text-white fw-bold fs-4"
                    onClick={() => setPagina('inicio')}>
                    🎮 GameShop DAW
                </button>

                <div className="d-flex gap-2">
                    <button
                        className={`btn ${pagina === 'inicio' ? 'btn-primary' : 'btn-outline-light'}`}
                        onClick={() => setPagina('inicio')}>
                        Inicio
                    </button>

                    <button
                        className={`btn ${pagina === 'productos' ? 'btn-primary' : 'btn-outline-light'}`}
                        onClick={() => setPagina('productos')}>
                        Productos
                    </button>

                    <button
                        className={`btn ${pagina === 'carrito' ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={() => setPagina('carrito')}>
                        🛒 Carrito ({totalUnidades})
                    </button>
                </div>
            </div>
        </nav>
    )
}