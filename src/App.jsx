import './App.css';
import HomePage from './pages/HomePage';
import SortingCeremony from './pages/SortingCeremony.jsx';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sorting" element={<SortingCeremony />} />
    </Routes>
  );
}

export default App;
