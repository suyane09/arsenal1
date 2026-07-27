import { Link } from "react-router-dom";
import "../styles/sidebar.css";


function Sidebar() {

  return (

    <aside className="sidebar">

      <h2>
        Arsenal
      </h2>


      <nav>

        <Link to="/">
          Home
        </Link>


        <Link to="/dashboard">
          Dashboard
        </Link>


        <Link to="/produtos">
          Produtos
        </Link>

      </nav>


    </aside>

  );

}


export default Sidebar;