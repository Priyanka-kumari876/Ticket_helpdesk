import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Ticket from "./pages/Ticket";
import Header from "./components/Header/Header";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const isAuth = !!localStorage.getItem("token");

  return (
    <BrowserRouter>
      {isAuth && <Header />}

      <Routes>
        <Route
          path="/login"
          element={isAuth ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/register"
          element={isAuth ? <Navigate to="/" /> : <Register />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tickets/:id"
          element={
            <ProtectedRoute>
              <Ticket />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
