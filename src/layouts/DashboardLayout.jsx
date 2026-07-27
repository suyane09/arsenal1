import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import "../styles/layout.css";


function DashboardLayout({ children }) {

  return (

    <div className="layout">

      <Sidebar />

      <div className="content">

        <Header />

        <main className="page">

          {children}

        </main>

      </div>

    </div>

  );

}


export default DashboardLayout;