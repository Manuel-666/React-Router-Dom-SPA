import { Link } from "react-router-dom";

function Portafolio() {
  return (
    <div>
      <h1>Portafolio</h1>

      <Link to="/proyectos/101">Proyecto 101</Link>
      <br />
      <Link to="/proyectos/202">Proyecto 202</Link>
    </div>
  );
}

export default Portafolio;