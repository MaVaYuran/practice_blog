export const transformPost = (loadedPost) => ({
	id: loadedPost.id,
	title: loadedPost.title,
	imageUrl: loadedPost.image_url,
	content: loadedPost.content,
	publishedAt: loadedPost.published_at,
});
