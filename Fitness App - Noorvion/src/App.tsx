import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Welcome from './pages/onboarding/Welcome';
import Walkthrough from './pages/onboarding/Walkthrough';
import Auth from './pages/onboarding/Auth';
import Home from './pages/dashboard/Home';
import Scan from './pages/scanner/Scan';
import MealTracker from './pages/tracker/MealTracker';
import Profile from './pages/Profile'; // Need to create this path

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/welcome" replace />} />

            {/* Onboarding Routes */}
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/walkthrough" element={<Walkthrough />} />
            <Route path="/auth" element={<Auth />} />

            {/* App Routes */}
            <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Home />} />
                <Route path="/scan" element={<Scan />} />
                <Route path="/tracker" element={<MealTracker />} />
                <Route path="/profile" element={<Profile />} />
            </Route>
        </Routes>
    );
}

export default App;
