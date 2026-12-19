import { useState, useEffect } from "react";
import logo from "../assets/Aurelia_Motors.png";
import "../styles/Header.css";

function Header() {
    const [hora, setHora] = useState(() => new Date().toLocaleTimeString());

    // El intervalo se crea una sola vez y se limpia al desmontar
    useEffect(() => {
        const id = setInterval(() => {
            setHora(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <header className="cabecera">
            <div className="cabecera-izquierda">
                <img src={logo} alt="Logo Aurelia Motors" className="logo" />
                <h1>Aurelia Motors</h1>
            </div>
            <span className="hora">{hora}</span>
        </header>
    );
}

export default Header;
