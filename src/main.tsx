import { VisitProvider } from './services/VisitProvider';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import App from './app/App';
import './styles/tokens.css';
import './styles/global.css';
const router=createHashRouter([{path:'*',element:<VisitProvider><App /></VisitProvider>}]);
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router}/></React.StrictMode>);
