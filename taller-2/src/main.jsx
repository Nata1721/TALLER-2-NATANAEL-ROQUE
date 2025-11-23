import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';
import './index.scss'
import App from "./App"
import PerritosProvider from './providers/PerritosProvider';
import { BrowserRouter } from 'react-router';
import { RazasContext } from './providers/context';
import RazasProvider from './providers/RazasProvider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
      <PerritosProvider>
        <RazasProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </RazasProvider>
      </PerritosProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
