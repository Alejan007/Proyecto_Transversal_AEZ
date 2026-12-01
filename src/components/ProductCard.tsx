import "../styles/ProductCard.css";

interface ProductCardProps {
    titulo: string;
    precio: number;
    categoria: string;
    imagen: string;
}

function ProductCard({ titulo, precio, categoria, imagen }: ProductCardProps) {
    // Renderizado condicional de etiqueta según el rango de precio del vehículo
    const esGamaAlta = precio > 15000;

    return (
        <div className="tarjeta-coche">
            {/* Contenedor superior con la foto del vehículo */}
            <div className="tarjeta-coche-imagen">
                <img src={imagen} alt={titulo} />
                {esGamaAlta && (
                    <span className="badge-coche badge-premium">Gama Alta</span>
                )}
            </div>

            {/* Información del vehículo */}
            <div className="tarjeta-coche-info">
                <span className="categoria-coche">{categoria}</span>
                <h3 className="titulo-coche">{titulo}</h3>

                <div className="tarjeta-coche-pie">
                    <span className="precio-coche">{precio.toLocaleString("es-ES")} €</span>
                    <button className="boton-detalle">Ver Detalle</button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;