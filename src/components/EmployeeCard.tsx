import "../styles/EmployeeCard.css";

interface EmployeeCardProps {
    nombre: string;
    email: string;
    ciudad: string;
    imagen: string;
}

function EmployeeCard({ nombre, email, ciudad, imagen }: EmployeeCardProps) {
    return (
        <div className="employee-card tarjeta">
            <div className="employee-cabecera">
                <img src={imagen} alt={nombre} className="employee-avatar" />
                <h3>{nombre}</h3>
            </div>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Ciudad:</strong> {ciudad}</p>
        </div>
    );
}

export default EmployeeCard;