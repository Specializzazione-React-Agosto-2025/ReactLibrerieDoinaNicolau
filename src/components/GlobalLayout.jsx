import { Outlet, Link } from "react-router-dom";
import Navbar from "./navigations/Navbar";

export default function GlobalLayout() {
  return (

    <>
      <Navbar/>

      <main className="flex-grow container mx-auto p-6">
        <Outlet />
      </main>
    
    </>
    
  );
}
