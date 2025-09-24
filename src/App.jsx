import router from "./routing/Router";
import './App.css'
import "./index.css";
import { RouterProvider } from "react-router-dom";

function App() {

  return <RouterProvider router = {router} />;
}

export default App
