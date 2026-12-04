import { useState, useEffect } from "react";
import EmployeeCard from "../components/EmployeeCard";
import BarraHerramientas from "../components/BarraHerramientas";
import MensajeEstado from "../components/MensajeEstado";

interface Employee {
    id: number;
    name: string;
    email: string;
    address: { city: string };
    company: { name: string };
}

function Personal() {
    const [empleados, setEmpleados] = useState<Employee[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [actualizado, setActualizado] = useState<string | null>(null);
    const [busqueda, setBusqueda] = useState<string>("");

    const cargarDatos = async (signal?: AbortSignal) => {
        setCargando(true);
        setError(null);
        try {
            const respuesta = await fetch("https://jsonplaceholder.typicode.com/users", { signal });
            if (!respuesta.ok) {
                throw new Error(`Error en el servidor: ${respuesta.status}`);
            }
            const datos = await respuesta.json();
            setEmpleados(datos);
            setActualizado(new Date().toLocaleTimeString());
        } catch (e: unknown) {
            if (e instanceof Error && e.name === "AbortError") return;
            console.error("Error al cargar los vendedores:", e);
            setError("No se han podido cargar los vendedores. Comprueba tu conexión e inténtalo de nuevo.");
        } finally {
            if (!signal?.aborted) setCargando(false);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        cargarDatos(controller.signal);

        return () => controller.abort();
    }, []);

    const empleadosFiltrados = empleados.filter((emp) =>
        emp.name.toLowerCase().includes(busqueda.toLowerCase()));

    return (
        <>
            <BarraHerramientas onRecargar={() => cargarDatos()} cargando={cargando} actualizado={actualizado}>
                <input
                    type="text"
                    className="buscador"
                    placeholder="Buscar vendedor por nombre..."
                    aria-label="Buscar vendedor por nombre"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                {!cargando && !error && (
                    <span className="contador">
                        {empleadosFiltrados.length} de {empleados.length} vendedores
                    </span>
                )}
            </BarraHerramientas>

            {cargando ? (
                <MensajeEstado tipo="cargando" texto="Cargando vendedores…" />
            ) : error ? (
                <MensajeEstado tipo="error" texto={error} onReintentar={() => cargarDatos()} />
            ) : empleadosFiltrados.length === 0 ? (
                <MensajeEstado
                    tipo="vacio"
                    texto={busqueda ? `Ningún vendedor coincide con "${busqueda}".` : "No hay vendedores disponibles."}
                />
            ) : (
                <div className="grid">
                    {empleadosFiltrados.map((emp) => (
                        <EmployeeCard
                            key={emp.id}
                            nombre={emp.name}
                            email={emp.email}
                            ciudad={emp.address.city}
                            concesionario={emp.company.name}
                        />
                    ))}
                </div>
            )}
        </>
    );
}

export default Personal;
