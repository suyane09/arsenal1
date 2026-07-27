import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Produtos from "../pages/Produtos";

import DashboardLayout from "../layouts/DashboardLayout";


function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Página inicial */}
        <Route 
          path="/" 
          element={<Home />} 
        />


        {/* Login */}
        <Route 
          path="/login" 
          element={<Login />} 
        />


        {/* Área administrativa */}
        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />


        {/* Produtos */}
        <Route
          path="/produtos"
          element={
            <DashboardLayout>
              <Produtos />
            </DashboardLayout>
          }
        />


      </Routes>

    </BrowserRouter>

  );

}


export default AppRoutes;