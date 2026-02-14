import { createComment, getPost, getComments } from '../api';
import { ROLE } from '../constants/role';
import { sessions } from '../sessions';

export const addComment = async (hash, userId, postId, content) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.GUEST];

	const access = await sessions.access(hash, accessRoles);
	if (!access) {
		return {
			error: 'Доступ запрещён',
			res: null,
		};
	}

	await createComment(userId, postId, content);

	const post = await getPost(postId);
	const comments = await getComments(postId);
	console.log('addComment', comments);

	return {
		error: null,
		res: { ...post, comments },
	};
};
