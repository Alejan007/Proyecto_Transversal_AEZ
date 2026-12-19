import "../styles/ProductCard.css";

const UMBRAL_PREMIUM = 40000; // € a partir de los cuales un coche se marca como premium

interface ProductCardProps {
    titulo: string;
    precio: number;
    categoria: string;
    imagen: string;
}

function ProductCard({ titulo, precio, categoria, imagen }: ProductCardProps) {
    return (
        <div className="product-card">
            <div className="contenedor-imagen">
                <img src={imagen} alt={titulo} loading="lazy" />
            </div>

            <div className="product-info">
                {precio > UMBRAL_PREMIUM && (
                    <span className="etiqueta-premium">Premium</span>
                )}

                <h4 className="product-titulo">{titulo}</h4>
                <p className="product-categoria">{categoria}</p>
                <p className="product-precio">{precio.toLocaleString("es-ES")} €</p>
            </div>
        </div>
    );
}

export default ProductCard;