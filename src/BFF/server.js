import {
	authorize,
	fetchRoles,
	fetchUsers,
	logout,
	register,
	updateUserRole,
	removeUser,
	fetchPost,
	addComment,
	removePostComment,
	savePost,
	removePost,
} from './operations';

export const server = {
	logout,
	register,
	authorize,
	fetchRoles,
	fetchUsers,
	updateUserRole,
	removeUser,
	fetchPost,
	addComment,
	removePostComment,
	savePost,
	removePost,
};
