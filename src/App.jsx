import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Module1 from "./pages/Module1";
import Module2 from "./pages/Module2";
import Module3 from "./pages/Module3";
import Module4 from "./pages/Module4";
import Module5 from "./pages/Module5";
import Module6 from "./pages/Module6";
import Module7 from "./pages/Module7";
import Module8 from "./pages/Module8";
import Module9 from "./pages/Module9";
import Module10 from "./pages/Module10";

import MentorProfile from "./pages/MentorProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            AUTHENTICATION
        ========================= */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =========================
            DASHBOARD
        ========================= */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        {/* =========================
            MENTOR PROFILE
        ========================= */}

        <Route
          path="/mentor-profile"
          element={<MentorProfile />}
        />


        {/* =========================
            TRAINING MODULES
        ========================= */}

        <Route
          path="/module/1"
          element={<Module1 />}
        />

        <Route
          path="/module/2"
          element={<Module2 />}
        />

        <Route
          path="/module/3"
          element={<Module3 />}
        />

        <Route
          path="/module/4"
          element={<Module4 />}
        />

        <Route
          path="/module/5"
          element={<Module5 />}
        />

        <Route
          path="/module/6"
          element={<Module6 />}
        />

        <Route
          path="/module/7"
          element={<Module7 />}
        />

        <Route
          path="/module/8"
          element={<Module8 />}
        />

        <Route
          path="/module/9"
          element={<Module9 />}
        />

        <Route
          path="/module/10"
          element={<Module10 />}
        />


        {/* =========================
            UNKNOWN URL
        ========================= */}

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;