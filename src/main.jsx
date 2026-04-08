import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import Blog from './Blog';
import { Provider } from 'react-redux';
import { store } from './store';
import './index.css';

createRoot(document.getElementById('root')).render(
	<BrowserRouter>
		<Provider store={store}>
			<Blog />
		</Provider>
	</BrowserRouter>,
);
