import "../styles/IncidenciaCard.css";

interface IncidenciaCardProps {
    id: number;
    titulo: string;
    completada: boolean;
    onCompletar: () => void;
}

function IncidenciaCard({ id, titulo, completada, onCompletar }: IncidenciaCardProps) {
    return (
        <div className={`tarjeta-incidencia ${completada ? "resuelta" : "pendiente"}`}>
            <span className="insignia">
                {completada ? "✔ Completada" : "⏳ En trámite"}
            </span>
            <p>
                <strong>Solicitud #{id}</strong> · {titulo}
            </p>
            {!completada && (
                <button className="boton-accion" onClick={onCompletar}>
                    Marcar como completada
                </button>
            )}
        </div>
    );
}

export default IncidenciaCard;
