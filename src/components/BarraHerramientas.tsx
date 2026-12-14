import "../styles/Comun.css";

interface BarraHerramientasProps {
    onRecargar: () => void;
    cargando: boolean;
    children?: React.ReactNode;
}

function BarraHerramientas({ onRecargar, cargando, children }: BarraHerramientasProps) {
    return (
        <div className="barra-herramientas">
            <button className="boton-cargar" onClick={onRecargar} disabled={cargando}>
                {cargando ? "Cargando…" : "Recargar datos"}
            </button>

            {children}
        </div>
    );
}

export default BarraHerramientas;