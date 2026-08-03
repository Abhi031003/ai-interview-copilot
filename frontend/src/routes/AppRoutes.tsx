import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import InterviewSelectionPage from "../pages/InterviewSelectionPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/interviews"
        element={<InterviewSelectionPage />}
      />
    </Routes>
  );
}

export default AppRoutes;