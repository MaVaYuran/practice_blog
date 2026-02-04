import { ACTION_TYPE } from '../actions';

const appInitialState = {
	wasLogout: false,
};

export const appReducer = (state = appInitialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.LOGOUT:
			return {
				...state,
				wasLogout: !state.wasLogout,
			};
		default:
			return state;
	}
};
