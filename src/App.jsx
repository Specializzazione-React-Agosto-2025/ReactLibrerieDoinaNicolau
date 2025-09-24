import router from "./routing/Router";
import './App.css'
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { UserProvider } from "./contexts/UserContext";

function App() {
 return (
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  );
 
}

export default App
