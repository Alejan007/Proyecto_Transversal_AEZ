interface BarraHerramientasProps {
    onRecargar: () => void;
    cargando: boolean;
    actualizado: string | null;
    children?: React.ReactNode;
}

function BarraHerramientas({ onRecargar, cargando, actualizado, children }: BarraHerramientasProps) {
    return (
        <div className="barra-herramientas">
            <button className="boton-cargar" onClick={onRecargar} disabled={cargando}>
                {cargando ? "Cargando…" : "Recargar datos"}
            </button>

            {children}

            {actualizado && (
                <span className="actualizado" role="status">
                    Actualizado a las {actualizado}
                </span>
            )}
        </div>
    );
}

export default BarraHerramientas;
