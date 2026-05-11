import { Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import { ClientRoutes } from "./routes/ClientRoutes";
import ClientsLayouts from "./Layouts/ClientsLayouts";
import TransitionWrapper from "./animation";
import Shimmer from "./common/Shimmer";

function App() {
  const loading = true;

  return (
    <Routes>
      {/* Client Layout */}
      <Route
        path="/"
        element={
          <Suspense fallback={loading && <Shimmer />}>
            <ClientsLayouts />
          </Suspense>
        }
      >
        {ClientRoutes.map(({ path, component: Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <TransitionWrapper>
                <Component />
              </TransitionWrapper>
            }
          />
        ))}
      </Route>
    </Routes>
  );
}

export default App;
