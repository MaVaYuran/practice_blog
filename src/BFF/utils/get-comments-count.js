export const getCommentsCount = (comments, postId) => {
	return comments.filter((comment) => comment.postId === postId).length;
};
