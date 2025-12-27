import { createHashRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./Page/Home";
import AllMeals from "./Page/Allmeals";
import MealDetails from "./Page/MealDetails";

export default function App() {
  const routers = createHashRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <AllMeals /> },
        { path: "category/:category", element: <Home /> },
        { path: "mealdetails/:id", element: <MealDetails /> },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={routers} />
    </>
  );
}
