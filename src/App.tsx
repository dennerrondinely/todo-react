import { BrowserRouter, Route, Routes } from "react-router";
import { ComponentsPage } from "./pages/page-components";
import { LayoutMain } from "./pages/layout-main";
import { HomePage } from "./pages/home-page";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutMain />}>
          <Route index element={<HomePage />} />
          <Route element={<ComponentsPage />} path="/components" />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}