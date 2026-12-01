import { useState } from "react";
import Header from "./components/Header";
import SidebarItem from "./components/SidebarItem";
import BotonTema from "./components/BotonTema";
import Personal from "./views/Personal";
import Inventario from "./views/Inventario";
import Incidencias from "./views/Incidencias";
import { useTemaStore } from "./store/useTemaStore";
import "./styles/App.css";

function App(): React.JSX.Element {
  //Todos los colores del fondo han sido pedidos a la inteligencia artificial
  const pestañas = ["Personal", "Inventario", "Incidencias"];

  const [seccion, setSeccion] = useState<string>("Personal");
  const tema = useTemaStore((s) => s.tema);

  return (
    <div className={`app ${tema}`}>
      <Header />

      <div className="cuerpo">
        <nav className="sidebar">
          <BotonTema />
          {pestañas.map((pestaña) => (
            <SidebarItem
              key={pestaña}
              titulo={pestaña}
              activo={seccion === pestaña}
              onClick={() => setSeccion(pestaña)}
            />
          ))}
        </nav>

        <main id="panel_central">
          {seccion === "Personal" && <Personal />}
          {seccion === "Inventario" && <Inventario />}
          {seccion === "Incidencias" && <Incidencias />}
        </main>
      </div>
    </div>
  );
}

export default App;