import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import ChristmasApp from './christmas/ChristmasApp';
import { IS_CHRISTMAS } from './experience';

// IS_CHRISTMAS is a build-time constant, so the other edition is dropped from the bundle
const Root = IS_CHRISTMAS ? ChristmasApp : App;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
