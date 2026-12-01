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
                <img src={imagen} alt={titulo} />
            </div>

            <div className="product-info">
                {precio > 50 && (
                    <span className="etiqueta-premium">Vehículo / Recambio Premium</span>
                )}

                <h4 className="product-titulo">{titulo}</h4>
                <p className="product-categoria">{categoria}</p>
                <p className="product-precio">{precio} €</p>
            </div>
        </div>
    );
}

export default ProductCard;