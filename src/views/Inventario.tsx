import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import BarraHerramientas from "../components/BarraHerramientas";
import MensajeEstado from "../components/MensajeEstado";
import "../styles/Inventario.css";

interface Producto {
    id: number;
    title: string;
    price: number;
    category: string;
    thumbnail: string;
}

type Orden = "defecto" | "precio-asc" | "precio-desc";

function Inventario() {
    const [vehiculos, setVehiculos] = useState<Producto[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [actualizado, setActualizado] = useState<string | null>(null);
    const [busqueda, setBusqueda] = useState<string>("");
    const [orden, setOrden] = useState<Orden>("defecto");

    const cargarDatos = async (signal?: AbortSignal) => {
        setCargando(true);
        setError(null);
        try {
            const respuesta = await fetch("https://dummyjson.com/products/category/vehicle", { signal });
            if (!respuesta.ok) {
                throw new Error(`Error en el servidor: ${respuesta.status}`);
            }
            const datos = await respuesta.json();
            // Validación de que la propiedad products es un array válido
            setVehiculos(datos && Array.isArray(datos.products) ? datos.products : []);
            setActualizado(new Date().toLocaleTimeString());
        } catch (e: unknown) {
            if (e instanceof Error && e.name === "AbortError") return;
            console.error("Error al cargar vehículos:", e);
            setError("No se ha podido cargar el catálogo de vehículos. Comprueba tu conexión e inténtalo de nuevo.");
        } finally {
            if (!signal?.aborted) setCargando(false);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        cargarDatos(controller.signal);

        return () => controller.abort();
    }, []);

    const vehiculosFiltrados = vehiculos
        .filter((v) => v.title?.toLowerCase().includes(busqueda.toLowerCase()))
        .sort((a, b) => {
            if (orden === "precio-asc") return a.price - b.price;
            if (orden === "precio-desc") return b.price - a.price;
            return 0;
        });

    return (
        <>
            <BarraHerramientas onRecargar={() => cargarDatos()} cargando={cargando} actualizado={actualizado}>
                <input
                    type="text"
                    className="buscador"
                    placeholder="Buscar vehículo por modelo..."
                    aria-label="Buscar vehículo por modelo"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                <select
                    className="selector"
                    aria-label="Ordenar vehículos"
                    value={orden}
                    onChange={(e) => setOrden(e.target.value as Orden)}
                >
                    <option value="defecto">Orden por defecto</option>
                    <option value="precio-asc">Precio: de menor a mayor</option>
                    <option value="precio-desc">Precio: de mayor a menor</option>
                </select>
                {!cargando && !error && (
                    <span className="contador">
                        {vehiculosFiltrados.length} de {vehiculos.length} vehículos
                    </span>
                )}
            </BarraHerramientas>

            {cargando ? (
                <MensajeEstado tipo="cargando" texto="Cargando catálogo de vehículos…" />
            ) : error ? (
                <MensajeEstado tipo="error" texto={error} onReintentar={() => cargarDatos()} />
            ) : vehiculosFiltrados.length === 0 ? (
                <MensajeEstado
                    tipo="vacio"
                    texto={busqueda ? `Ningún vehículo coincide con "${busqueda}".` : "No hay vehículos en el catálogo."}
                />
            ) : (
                <div className="grid-inventario">
                    {vehiculosFiltrados.map((v) => (
                        <ProductCard
                            key={v.id}
                            titulo={v.title || "Vehículo"}
                            precio={v.price || 0}
                            categoria={v.category || "Coches"}
                            imagen={v.thumbnail || ""}
                        />
                    ))}
                </div>
            )}
        </>
    );
}

export default Inventario;
