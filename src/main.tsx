import { createRoot } from 'react-dom/client';

import App from './App';

// Self-hosted fonts (no Google Fonts request → faster first paint, no third-party IP leak).
// Only the subsets the site actually renders: Latin, Latin-Ext (₹ ₽) and Cyrillic for RU.
import '@fontsource/dotgothic16/latin-400.css';
import '@fontsource/dotgothic16/latin-ext-400.css';
import '@fontsource/dotgothic16/cyrillic-400.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/vt323/latin-ext-400.css';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import '@fontsource/space-mono/latin-400-italic.css';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
