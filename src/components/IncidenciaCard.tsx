import "../styles/IncidenciaCard.css";

interface IncidenciaCardProps {
    id: number;
    titulo: string;
    completada: boolean;
    onCompletar: () => void;
}

function IncidenciaCard({ id, titulo, completada }: IncidenciaCardProps) {
    return (
        <div className={`tarjeta-incidencia ${completada ? "resuelta" : "pendiente"}`}>
            <span className="insignia">
                {completada ? "✔ Completada" : "⏳ En trámite"}
            </span>
            <p>
                <strong>Solicitud #{id}</strong> · {titulo}
            </p>

        </div>
    );
}

export default IncidenciaCard;
