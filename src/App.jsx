
import SideBar from "./screens/SideBar";

import AppRoutes from "./routes/AppRoutes";



const App = () => {
  return (
    <div className="">
      <SideBar />

      <div>
        <AppRoutes />
      </div>
      
    </div>
  );
};

export default App;