import { ACTION_TYPE } from '../actions';

const postInitialState = {
	id: '',
	title: '',
	imageUrl: '',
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
		case ACTION_TYPE.RESET_POST_DATA: {
			return postInitialState;
		}
		default:
			return state;
	}
};
