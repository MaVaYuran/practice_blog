import { ACTION_TYPE } from '../actions';

const postInitialState = {
	id: '',
	title: '',
	imageUrl: null,
	content: '',
	publishedAt: '',
	comments: [],
};

export const postReducer = (state = postInitialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_POST_DATA: {
			return {
				...state,
				...action.payload,
			};
		}
		default:
			return state;
	}
};
