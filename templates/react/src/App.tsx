import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@emotion/react';
import useThemeSync from '@/hooks/useThemeSync';

import Home from '@/pages/home';
import NotFound from '@/pages/notfound';

const App = () => {
  const theme = useThemeSync();

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
