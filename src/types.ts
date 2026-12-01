export interface Producto {
    id: number;
    nombre: string;
    precio: number;
    descripcion: string;
    imagen: string;
    plataforma: string;
    genero: string;
    desarrollador: string;
    pegi: string;
    stock: number;
    destacado: boolean;
}

export interface ItemCarrito {
    producto: Producto;
    cantidad: number;
}

export type PaginaActual = 'inicio' | 'productos' | 'detalle' | 'carrito';