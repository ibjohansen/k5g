import { Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/HomePage/HomePage.jsx';
import { SofiePage } from '../pages/SofiePage/SofiePage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sofie" element={<SofiePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
