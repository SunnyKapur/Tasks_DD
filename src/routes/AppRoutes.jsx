import SideBar from "../screens/SideBar";
import Analytic from "../pages/Dashboards/Analytic";
import Crypto from "../pages/Dashboards/Crypto";
import E_Commerce from "../pages/Dashboards/E_Commerce";
import Clients from "../pages/AllPages/Clients";
import Orders from "../pages/AllPages/Orders";
import Pricing from "../pages/AllPages/Pricing";
import Projects from "../pages/AllPages/Projects";
import Settings from "../pages/AllPages/Settings";
import { Route, Routes } from "react-router";

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/analytic" element={<Analytic />} />
        <Route path="/crypto" element={<Crypto />} />
        <Route path="/e_commerce" element={<E_Commerce />} />

        <Route path="/clients" element={<Clients />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
