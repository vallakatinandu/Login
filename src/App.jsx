import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./Login/login";
import Register from "./Login/register";
import Dashboard from "./Dashboard/dashboard";
import ProtectedRoutes from "./routes/protectedRoutes";

function App() {
  return (
    <>
      <Routes>
        {/* Default route goes to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes>
              <Dashboard />
            </ProtectedRoutes>
          }
        />
      </Routes>
    </>
  );
}

export default App;
