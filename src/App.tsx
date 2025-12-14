import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ARPage from './components/ARPage';
import './App.css';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/ar" element={<ARPage />} />
                <Route path="/" element={<Navigate to="/ar" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
