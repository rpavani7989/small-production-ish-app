import './App.css';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './Pages/Dashboard';
import LoginPage from './Pages/LoginPage';
import RegisterPage from './Pages/RegisterPage';
import CampaignsPage from './Pages/CampaignPage';
import LeadPage from './Pages/LeadPage';


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/campaign' element={<CampaignsPage />} />
        <Route path='/lead' element={<LeadPage />} />
      </Routes>
    </div>
  );
}

export default App;
