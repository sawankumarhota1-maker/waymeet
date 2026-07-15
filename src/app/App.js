import { jsx as _jsx } from "react/jsx-runtime";
import { BrowserRouter, useRoutes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { routes } from './routes';
function Router() {
    return useRoutes(routes);
}
export function App() {
    return (_jsx(AppProvider, { children: _jsx(BrowserRouter, { children: _jsx(Router, {}) }) }));
}
