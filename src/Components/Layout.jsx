import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <main className=" bg-gray-200 min-h-screen">
      <div className="container px-10 md:px-0">
        <Navbar />
        <Outlet></Outlet>
      </div>
    </main>
  );
}
