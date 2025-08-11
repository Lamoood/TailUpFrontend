import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";

function AdminLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
