import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import EditPost from "./pages/EditPost.jsx";
import FeedPage from "./pages/FeedPage.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<FeedPage />} />
          <Route path="/explore" element={<FeedPage exploreOnly />} />
          <Route path="/posts/:id/edit" element={<EditPost />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
