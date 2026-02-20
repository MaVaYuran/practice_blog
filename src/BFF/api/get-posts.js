import { transformPost } from '../transformers';

export const getPosts = async (searchPhrase, page, limit) => {
	let url = `http://localhost:3000/posts?_page=${page}&_limit=${limit}`;

	if (searchPhrase) {
		url += `&title_like=${searchPhrase}`;
	}

	const responce = await fetch(url);

	const totalCount = responce.headers.get('X-Total-Count');
	const lastPage = Math.ceil(totalCount / limit);
	const posts = await responce.json();

	const trPosts = posts.map((post) => transformPost(post));
	return { posts: trPosts, lastPage };
};
