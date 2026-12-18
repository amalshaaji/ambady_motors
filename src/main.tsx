import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles.css';

const container = document.getElementById('root')!;
if (container.childElementCount > 0) hydrateRoot(container, <App />);
else createRoot(container).render(<App />);
