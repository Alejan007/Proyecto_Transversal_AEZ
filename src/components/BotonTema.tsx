import { useTemaStore } from "../store/useTemaStore";

function BotonTema(): React.JSX.Element {
    const tema = useTemaStore((s) => s.tema);
    const cambiarTema = useTemaStore((s) => s.cambiarTema);

    return (
        <button className="item-sidebar" onClick={cambiarTema}>
            {tema === "claro" ? "Modo oscuro" : "Modo claro"}
        </button>
    );
}

export default BotonTema;