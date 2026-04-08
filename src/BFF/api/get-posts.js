import { transformPost } from '../transformers';

export const getPosts = async (searchPhrase, page, limit) => {
	let url = `http://localhost:3000/posts?_page=${page}&_limit=${limit}`;

	if (searchPhrase) {
		url += `&title_like=${searchPhrase}`;
	}

	const response = await fetch(url);
	console.log('responce', response);

	const totalCount = response.headers.get('X-Total-Count');
	const lastPage = Math.ceil(totalCount / limit);
	const posts = await response.json();

	const trPosts = posts.map((post) => transformPost(post));
	console.log('transformPost', trPosts);
	return { posts: trPosts, lastPage };
};
