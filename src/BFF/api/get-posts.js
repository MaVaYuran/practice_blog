import { transformPost } from '../transformers';

export const getPosts = () =>
	fetch('http://localhost:3000/posts')
		.then((loadedData) => loadedData.json())
		.then((posts) => posts && posts.map((post) => transformPost(post)));
