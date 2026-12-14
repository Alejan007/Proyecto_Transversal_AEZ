import { useState, useEffect } from "react";
import EmployeeCard from "../components/EmployeeCard";
import "../styles/Personal.css";

interface Employee {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    image: string;
    address: {
        city: string;
    };
}

interface PersonalProps {
    busqueda?: string;
}

function Personal({ busqueda = "" }: PersonalProps) {
    const [empleados, setEmpleados] = useState<Employee[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);

    useEffect(() => {
        setCargando(true);
        fetch("https://dummyjson.com/users")
            .then((res) => res.json())
            .then((data) => {
                setEmpleados(data.users || []);
                setCargando(false);
            })
            .catch(() => setCargando(false));
    }, []);

    const empleadosFiltrados = empleados.filter((emp) =>
        `${emp.firstName} ${emp.lastName}`.toLowerCase().includes((busqueda || "").toLowerCase())
    );

    if (cargando) return <p>Cargando...</p>;

    return (
        <div className="grid-personal">
            {empleadosFiltrados.map((emp) => (
                <EmployeeCard
                    key={emp.id}
                    nombre={`${emp.firstName} ${emp.lastName}`}
                    email={emp.email}
                    ciudad={emp.address?.city || "Sin ciudad"}
                    imagen={emp.image}
                />
            ))}
        </div>
    );
}

export default Personal;