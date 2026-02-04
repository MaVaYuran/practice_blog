import { thunk } from 'redux-thunk';
import { legacy_createStore, combineReducers, compose, applyMiddleware } from 'redux';
import {
	usersReducer,
	userReducer,
	postReducer,
	postsReducer,
	appReducer,
} from './reducers';

const rootReducer = combineReducers({
	post: postReducer,
	posts: postsReducer,
	user: userReducer,
	users: usersReducer,
	app: appReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = legacy_createStore(
	rootReducer,
	composeEnhancers(applyMiddleware(thunk)),
);
