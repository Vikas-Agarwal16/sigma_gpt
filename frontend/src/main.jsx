import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./context/AuthContext.jsx";
import { BrowserRouter } from "react-router-dom";
import { MyContextProvider } from "./MyContext.jsx";

import "./index.css";
import AppRoutes from "./routes/AppRoutes.jsx";

createRoot(
  document.getElementById("root")
).render(
<StrictMode>

  <MyContextProvider>

    <BrowserRouter>

      <AuthProvider>

        <AppRoutes />

      </AuthProvider>

    </BrowserRouter>

  </MyContextProvider>

</StrictMode>
);