import React from "react";
import { useNavigate } from "react-router";

const SideBar = () => {
  let navigate = useNavigate();

  return (
    <div className="flex">
      <div className="w-[300px] min-h-screen bg-slate-800 text-white mb-6 pl-6">
        <h1 className="text-xl font-bold mb-6 mt-2">
          AdmitKit{" "}
          <span className="p-1 rounded bg-blue-600  text-[10px] ">PRO</span>
        </h1>

        <div className="flex items-center gap-3 mb-6">
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-10 h-10 rounded"
          />
          <div>
            <h3 className="text-xl ">Charls Hall</h3>
            <h4 className="text-[15px] ">Designer</h4>
          </div>
        </div>

        <p className="text-[13px] mb-3 text-gray-400">Pages</p>

        <div className="flex flex-col gap-40">
          <div className="h-[20px] w-full ">
            <h2 className="p-2 rounded hover:bg-slate-700 cursor-pointer">
              {" "}
              Dashboards
            </h2>

            <div className="w-full">
              <p
                onClick={() => navigate("/analytic")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Analytics
              </p>
              <p
                onClick={() => navigate("/e_commerce")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                E-Commerce
              </p>
              <p
                onClick={() => navigate("/crypto")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Crypto
              </p>
            </div>
          </div>

          <div>
            <h2 className="p-2 rounded hover:bg-slate-700 cursor-pointer">
              Pages
            </h2>

            <div className="w-full">
              <p
                onClick={() => navigate("/settings")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Settings
              </p>
              <p
                onClick={() => navigate("/projects")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Projects
              </p>
              <p
                onClick={() => navigate("/clients")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Clients
              </p>
              <p
                onClick={() => navigate("/orders")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Orders
              </p>
              <p
                onClick={() => navigate("/pricing")}
                className="text-sm opacity-50 p-2 rounded hover:bg-slate-700 cursor-pointer"
              >
                Pricing
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
