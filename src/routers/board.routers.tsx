import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Board from "../Components/Board";
import Player from "../Components/PlayerName";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Player />,  
  },
  {
    path: "/board",
    element: <Board />,    
  },
]);

function Routers(): JSX.Element {
  return <RouterProvider router={router} />;
}

export default Routers;
