import { createHashRouter, Navigate, RouterProvider } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProcessPage } from "./pages/ProcessPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { StudioPage } from "./pages/StudioPage";

// the Work index is the only page that needs framer-motion, so it ships separately
const loadWork = () => import("./pages/ProjectsPage");
const workRoute = (filter?: "Architecture" | "Interior") => async () => {
  const { ProjectsPage } = await loadWork();
  return { element: <ProjectsPage filter={filter} /> };
};

// fetched ahead once the first page has loaded, so opening Work stays instant
window.addEventListener("load", () => window.setTimeout(() => void loadWork().catch(() => {}), 600), { once: true });

const router = createHashRouter([
  {
    element: <SiteLayout />,
    HydrateFallback: () => null,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/projects", lazy: workRoute() },
      { path: "/projects/architecture", lazy: workRoute("Architecture") },
      { path: "/projects/interior", lazy: workRoute("Interior") },
      { path: "/projects/:slug", element: <ProjectDetailPage /> },
      { path: "/studio", element: <StudioPage /> },
      { path: "/process", element: <ProcessPage /> },
      { path: "/journal", element: <Navigate to="/process" replace /> },
      { path: "/team", element: <Navigate to="/studio?scene=1" replace /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/privacy", element: <LegalPage type="Privacy" /> },
      { path: "/terms", element: <LegalPage type="Terms" /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
