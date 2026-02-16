import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Products } from './pages/Products';
import { Stock } from './pages/Stock';
import { Orders } from './pages/Orders';
import { Messagerie } from './pages/Messagerie';
import { Settings } from './pages/Settings';
import { Blog } from './pages/Blog';
import { Annuaire } from './pages/Annuaire';
import { Appointments } from './pages/Appointments';
import { Users } from './pages/Users';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import WhatsAppWidget from './components/widgets/WhatsAppWidget';
import AIChatWidget from './components/widgets/AIChatWidget';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="produits" element={<Products />} />
            <Route path="stock" element={<Stock />} />
            <Route path="commandes" element={<Orders />} />
            <Route path="blog" element={<Blog />} />
            <Route path="annuaire" element={<Annuaire />} />
            <Route path="messagerie" element={<Messagerie />} />
            <Route path="rendez-vous" element={<Appointments />} />
            <Route path="utilisateurs" element={<Users />} />
            <Route path="parametres" element={<Settings />} />
          </Route>
        </Routes>
        <WhatsAppWidget />
        <AIChatWidget />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
