import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Chargers from './pages/Chargers';
import ChargerDetails from './pages/ChargerDetails';
import Transactions from './pages/Transactions';
import Config from './pages/Config';

export const OcppAdmin: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="chargers" element={<Chargers />} />
          <Route path="chargers/:id" element={<ChargerDetails />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="config" element={<Config />} />
        </Route>
      </Routes>
    </Router>
  );
};
