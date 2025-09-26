import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import LibraryPage from './pages/LibraryPage';
import ProtectedRoute from './components/ProtectedRoute';
import './index.css';
import './App.css';  

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="bg-gray-100 min-h-screen">
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route element={<ProtectedRoute />}>
                            <Route path="/" element={<LibraryPage />} />
                        </Route>
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;