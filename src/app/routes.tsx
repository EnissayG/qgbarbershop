import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Layout } from "./components/Layout";

const Services = lazy(() => import("./pages/Services").then((m) => ({ default: m.Services })));
const Team = lazy(() => import("./pages/Team").then((m) => ({ default: m.Team })));
const Formations = lazy(() => import("./pages/Formations").then((m) => ({ default: m.Formations })));
const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));
const Reserve = lazy(() => import("./pages/Reserve").then((m) => ({ default: m.Reserve })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: Services },
      { path: "reserver", Component: Reserve },
      { path: "equipe", Component: Team },
      { path: "formations", Component: Formations },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
