import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const container = document.getElementById('root');
if (container.hasChildNodes()) hydrateRoot(container, <App />);
else createRoot(container).render(<App />);
