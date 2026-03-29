import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { SocketProvider } from "./context/SocketContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobListings from "./pages/JobListings";
import JobDetail from "./pages/JobDetail";
import Profile from "./pages/Profile";
import PostJob from "./pages/PostJob";
import SeekerDashboard from "./pages/Dashboard/SeekerDashboard";
import RecruiterDashboard from "./pages/Dashboard/RecruiterDashboard";
import Chat from "./pages/Chat";

const DashboardRouter = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" />;
  return user.role === "recruiter" ? <RecruiterDashboard /> : <SeekerDashboard />;
};

const App = () => {
  return (
    <AuthProvider>
      <SocketProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/jobs" element={<JobListings />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                <Route path="/dashboard" element={
                  <ProtectedRoute><DashboardRouter /></ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute><Profile /></ProtectedRoute>
                } />
                <Route path="/post-job" element={
                  <ProtectedRoute role="recruiter"><PostJob /></ProtectedRoute>
                } />
                <Route path="/edit-job/:id" element={
                  <ProtectedRoute role="recruiter"><PostJob /></ProtectedRoute>
                } />
                <Route path="/chat" element={
                  <ProtectedRoute><Chat /></ProtectedRoute>
                } />
                <Route path="/chat/:userId" element={
                  <ProtectedRoute><Chat /></ProtectedRoute>
                } />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: { borderRadius: "10px", background: "#333", color: "#fff" },
              }}
            />
          </div>
        </Router>
      </SocketProvider>
    </AuthProvider>
  );
};

export default App;