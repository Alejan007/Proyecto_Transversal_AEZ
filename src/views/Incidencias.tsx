import { useState, useEffect } from "react";
import IncidenciaCard from "../components/IncidenciaCard";
import BarraHerramientas from "../components/BarraHerramientas";
import MensajeEstado from "../components/MensajeEstado";

interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

type Filtro = "todas" | "pendientes" | "completadas";

function Incidencias() {
    const [incidencias, setIncidencias] = useState<Todo[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [actualizado, setActualizado] = useState<string | null>(null);
    const [filtro, setFiltro] = useState<Filtro>("todas");

    const cargarDatos = async (signal?: AbortSignal) => {
        setCargando(true);
        setError(null);
        try {
            const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=8", { signal });
            if (!respuesta.ok) {
                throw new Error(`Error en el servidor: ${respuesta.status}`);
            }
            const datos = await respuesta.json();
            setIncidencias(datos);
            setActualizado(new Date().toLocaleTimeString());
        } catch (e: unknown) {
            if (e instanceof Error && e.name === "AbortError") return;
            console.error("Error al cargar las solicitudes:", e);
            setError("No se han podido cargar las solicitudes de compra. Comprueba tu conexión e inténtalo de nuevo.");
        } finally {
            if (!signal?.aborted) setCargando(false);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        cargarDatos(controller.signal);

        return () => controller.abort();
    }, []);

    // Acción local: la API es solo de lectura, así que el cambio se mantiene hasta recargar
    const completar = (id: number) => {
        setIncidencias((prev) => prev.map((t) => (t.id === id ? { ...t, completed: true } : t)));
    };

    const pendientes = incidencias.filter((t) => !t.completed).length;
    const completadas = incidencias.length - pendientes;

    const filtros: { valor: Filtro; etiqueta: string; total: number }[] = [
        { valor: "todas", etiqueta: "Todas", total: incidencias.length },
        { valor: "pendientes", etiqueta: "En trámite", total: pendientes },
        { valor: "completadas", etiqueta: "Completadas", total: completadas },
    ];

    const visibles = incidencias.filter((t) => {
        if (filtro === "pendientes") return !t.completed;
        if (filtro === "completadas") return t.completed;
        return true;
    });

    return (
        <>
            <BarraHerramientas onRecargar={() => cargarDatos()} cargando={cargando} actualizado={actualizado}>
                <div className="filtros" role="group" aria-label="Filtrar solicitudes por estado">
                    {filtros.map((f) => (
                        <button
                            key={f.valor}
                            className={`chip ${filtro === f.valor ? "activo" : ""}`}
                            aria-pressed={filtro === f.valor}
                            onClick={() => setFiltro(f.valor)}
                        >
                            {f.etiqueta} ({f.total})
                        </button>
                    ))}
                </div>
            </BarraHerramientas>

            {cargando ? (
                <MensajeEstado tipo="cargando" texto="Cargando solicitudes de compra…" />
            ) : error ? (
                <MensajeEstado tipo="error" texto={error} onReintentar={() => cargarDatos()} />
            ) : visibles.length === 0 ? (
                <MensajeEstado
                    tipo="vacio"
                    texto={filtro === "todas" ? "No hay solicitudes de compra." : "No hay solicitudes en este estado."}
                />
            ) : (
                <div className="grid">
                    {visibles.map((t) => (
                        <IncidenciaCard
                            key={t.id}
                            id={t.id}
                            titulo={t.title}
                            completada={t.completed}
                            onCompletar={() => completar(t.id)}
                        />
                    ))}
                </div>
            )}
        </>
    );
}

export default Incidencias;
