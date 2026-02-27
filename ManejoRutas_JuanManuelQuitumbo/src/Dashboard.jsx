import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>
      <h2>Bienvenido, este es mi dashboard </h2>
      <button onClick={() => navigate("/servicios")}>
        Ir a Servicios
      </button>
    </div>
  );
}

export default Dashboard;



/* ¿Qué es una SPA?

Una SPA (Single Page Application) es una aplicación web que funciona en una sola página.
No recarga el navegador cuando cambias de sección, solo actualiza el contenido dinámicamente con JavaScript.*/



/*¿Para qué sirve BrowserRouter?

BrowserRouter sirve para manejar la navegación entre páginas en React sin recargar el navegador.
Permite que las URLs cambien mientras la aplicación sigue siendo una SPA. */



/*¿Cuál es la función de Route?

Route sirve para definir qué componente se debe mostrar según la URL.

Ejemplo:
Si la ruta es /servicios, muestra el componente Servicios. */



/*¿Qué hace useParams?
useParams() permite obtener parámetros dinámicos de la URL.

Ejemplo:
Si la URL es: /proyectos/123 */

/*¿Cuándo usarías useNavigate?

useNavigate() se usa cuando quieres redirigir al usuario mediante código, por ejemplo:
Cuando un botón envía a otra página.
Después de enviar un formulario.
Para regresar al inicio. */