import "../styles/EmployeeCard.css";

interface EmployeeCardProps {
    nombre: string;
    email: string;
    ciudad: string;
    concesionario: string;
}

function EmployeeCard({ nombre, email, ciudad, concesionario }: EmployeeCardProps) {
    return (
        <div className="tarjeta tarjeta-empleado">
            <h3>{nombre}</h3>
            <p>Concesionario: {concesionario}</p>
            <p>Email: {email}</p>
            <p>Ciudad: {ciudad}</p>
        </div>
    );
}

export default EmployeeCard;
