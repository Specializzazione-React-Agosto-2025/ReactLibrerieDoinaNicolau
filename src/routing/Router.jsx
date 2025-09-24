
import { createBrowserRouter } from "react-router-dom";
import GlobalLayout from "../components/GlobalLayout";
import Home from "../views/Home";
import Register from "../views/Register";
import { get_posts } from "./loaders/loaders";

const router = createBrowserRouter([
  {
    path: "/",
    element: <GlobalLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: get_posts
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
]);

export default router
