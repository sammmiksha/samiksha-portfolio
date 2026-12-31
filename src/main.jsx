import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/nunito';
import '@fontsource-variable/caveat';
import './styles/global.css';
import { SeasonProvider } from './hooks/SeasonProvider.jsx';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <SeasonProvider>
        <App />
      </SeasonProvider>
    </MotionConfig>
  </StrictMode>,
);
