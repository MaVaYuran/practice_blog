import { setPostData } from './set-post-data';

export const saveUpdatedPostAsync = (requestServer, newPostData) => (dispatch) =>
	requestServer('saveUpdatedPost', newPostData).then((updatedPost) =>
		dispatch(setPostData(updatedPost.res)),
	);
