import { Outlet } from "react-router-dom";
import Navbar from "../components/client/Navbar";
const ClientsLayouts = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar / Header */}
      <Navbar />

      {/* Main Content */}
      <main className="w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default ClientsLayouts;
