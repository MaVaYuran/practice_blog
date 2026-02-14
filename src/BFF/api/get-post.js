import { transformPost } from '../transformers';

export const getPost = async (postId) => {
	return fetch(`http://localhost:3000/posts/${postId}`)
		.then((loadedData) => loadedData.json())
		.then((loadedPost) => {
			return loadedPost && transformPost(loadedPost);
		});
};
