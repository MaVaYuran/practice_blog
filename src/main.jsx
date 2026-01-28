import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import Blog from './Blog';
import './index.css';

createRoot(document.getElementById('root')).render(
	<BrowserRouter>
		<Blog />
	</BrowserRouter>,
);
