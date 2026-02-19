import { transformPost } from '../transformers';

export const getPosts = (page, limit) =>
	fetch(`http://localhost:3000/posts?_page=${page}&_per_page=${limit}`)
		.then((loadedData) => loadedData.json())
		.then((responce) => {
			const posts = responce.data;
			const lastPage = responce.last;

			if (!posts) return { posts: [], lastPage: 1 };
			const trPosts = posts.map((post) => transformPost(post));

			return { posts: trPosts, lastPage };
		});
