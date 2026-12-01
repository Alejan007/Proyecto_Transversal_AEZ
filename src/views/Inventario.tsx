import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/Inventario.css"

interface Producto {
    id: number;
    title: string;
    price: number;
    category: string;
    thumbnail: string;
}

interface InventarioProps {
    busqueda?: string;
}

function Inventario({ busqueda = "" }: InventarioProps) {
    const [accesorios, setAccesorios] = useState<Producto[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);

    useEffect(() => {
        setCargando(true);
        fetch("https://dummyjson.com/products/category/vehicle")
            .then((res) => res.json())
            .then((data) => {
                // Validación de que la propiedad products es un array válido
                if (data && Array.isArray(data.products)) {
                    setAccesorios(data.products);
                } else {
                    setAccesorios([]);
                }
                setCargando(false);
            })
            .catch((error) => {
                console.error("Error al cargar vehículos:", error);
                setAccesorios([]);
                setCargando(false);
            });
    }, []);

    // Filtrado seguro en tiempo real
    const accesoriosFiltrados = accesorios.filter((a) =>
        a.title?.toLowerCase().includes((busqueda || "").toLowerCase())
    );

    if (cargando) {
        return <div className="mensaje-cargando">Cargando catálogo de vehículos...</div>;
    }

    if (accesoriosFiltrados.length === 0) {
        return <div className="mensaje-cargando">No se encontraron vehículos.</div>;
    }

    return (
        <div className="grid-inventario">
            {accesoriosFiltrados.map((a) => (
                <ProductCard
                    key={a.id}
                    titulo={a.title || "Vehículo"}
                    precio={a.price || 0}
                    categoria={a.category || "Coches"}
                    imagen={a.thumbnail || ""}
                />
            ))}
        </div>
    );
}

export default Inventario;