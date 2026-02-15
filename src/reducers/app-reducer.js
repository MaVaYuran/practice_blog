import { ACTION_TYPE } from '../actions';

const appInitialState = {
	wasLogout: false,
	modal: {
		isOpen: false,
		text: '',
		onCancel: () => {},
		onConfirm: () => {},
	},
};

export const appReducer = (state = appInitialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.LOGOUT:
			return {
				...state,
				wasLogout: !state.wasLogout,
			};
		case ACTION_TYPE.OPEN_MODAL:
			return { ...state, modal: { ...state.modal, ...action.payload, isOpen: true } };
		case ACTION_TYPE.CLOSE_MODAL_WINDOW:
			return appInitialState;
		default:
			return state;
	}
};
