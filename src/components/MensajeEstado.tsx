interface MensajeEstadoProps {
    tipo: "cargando" | "error" | "vacio";
    texto: string;
    onReintentar?: () => void;
}

function MensajeEstado({ tipo, texto, onReintentar }: MensajeEstadoProps) {
    return (
        <div
            className={`mensaje-estado ${tipo}`}
            role={tipo === "error" ? "alert" : "status"}
        >
            {tipo === "cargando" && <span className="spinner" aria-hidden="true" />}
            <p>{texto}</p>
            {tipo === "error" && onReintentar && (
                <button className="boton-accion" onClick={onReintentar}>
                    Reintentar
                </button>
            )}
        </div>
    );
}

export default MensajeEstado;
