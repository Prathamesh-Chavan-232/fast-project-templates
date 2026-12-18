import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "@/components/Layout";
import { Home } from "@/routes/Home";
import { NotFound } from "@/routes/NotFound";
import { ThemeProvider } from "@/theme/theme-provider";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
