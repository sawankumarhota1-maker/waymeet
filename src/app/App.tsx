import { BrowserRouter, useRoutes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { routes } from './routes';

function Router() {
  return useRoutes(routes);
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </AppProvider>
  );
}
