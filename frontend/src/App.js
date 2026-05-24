import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import HomePage        from './pages/HomePage';
import VideoDetailPage from './pages/VideoDetailPage';
import EditVideoPage   from './pages/EditVideoPage';
import UploadPage      from './pages/UploadPage';
import MyVideosPage    from './pages/MyVideosPage';
import LoginPage       from './pages/LoginPage';
import RegisterPage    from './pages/RegisterPage';
import Navbar          from './components/Navbar';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Yükleniyor...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"          element={<HomePage />} />
        <Route path="/video/:id" element={<VideoDetailPage />} />
        <Route path="/login"     element={<LoginPage />} />
        <Route path="/register"  element={<RegisterPage />} />

        <Route path="/upload"         element={<PrivateRoute><UploadPage /></PrivateRoute>} />
        <Route path="/my-videos"      element={<PrivateRoute><MyVideosPage /></PrivateRoute>} />
        <Route path="/video/:id/edit" element={<PrivateRoute><EditVideoPage /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;