import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Roles from './pages/Roles';
import Team from './pages/Team';
import Clients from './pages/Clients';
import Leads from './pages/Leads';
import Work from './pages/Work';
import Payments from './pages/Payments';
import PaymentSettings from './pages/PaymentSettings';
import VideoReviews from './pages/VideoReviews';
import ReviewPortal from './pages/ReviewPortal';
import Channels from './pages/Channels';
import CustomFeatures from './pages/CustomFeatures';
import Auth from './pages/Auth';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/auth" element={<Auth />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="roles" element={<Roles />} />
            <Route path="team" element={<Team />} />
            <Route path="clients" element={<Clients />} />
            <Route path="leads" element={<Leads />} />
            <Route path="work" element={<Work />} />
            <Route path="payments" element={<Payments />} />
            <Route path="settings" element={<PaymentSettings />} />
            <Route path="reviews" element={<VideoReviews />} />
            <Route path="channels" element={<Channels />} />
            <Route path="custom" element={<CustomFeatures />} />
          </Route>
          {/* Portal sits outside the dashboard layout */}
          <Route path="/portal" element={<ReviewPortal />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
