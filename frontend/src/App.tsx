import { Navigate, Route, Routes } from 'react-router-dom';
import { AppErrorBoundary } from './components/AppErrorBoundary';
import { AlterEgoProvider } from './context/AlterEgoContext';
import { CartPage } from './pages/CartPage';
import { InputPage } from './pages/InputPage';
import { LoadingPage } from './pages/LoadingPage';
import { LookbookPage } from './pages/LookbookPage';
import { MyntraPage } from './pages/MyntraPage';
import { PrototypeLayout } from './pages/PrototypeLayout';

function App() {
  return (
    <AppErrorBoundary>
      <AlterEgoProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/myntra" replace />} />
          <Route element={<PrototypeLayout />}>
            <Route path="/myntra" element={<MyntraPage />} />
            <Route path="/input" element={<InputPage />} />
            <Route path="/loading" element={<LoadingPage />} />
            <Route path="/lookbook" element={<LookbookPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Routes>
      </AlterEgoProvider>
    </AppErrorBoundary>
  );
}

export default App;
