import { useEffect, useLayoutEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectPost } from '../../selectors';
import { useMatch, useParams } from 'react-router';
import { useServerRequest } from '../../hooks/use-server-request';
import { loadPostAsync, RESET_POST_DATA } from '../../actions';
import { PostContainer, Comments, PostForm } from './components';
import styled from 'styled-components';

const PostContain = ({ className }) => {
	const params = useParams();
	const isCreating = useMatch('/post');
	const isEditing = useMatch('/posts/:id/edit');
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const post = useSelector(selectPost);

	useLayoutEffect(() => {
		dispatch(RESET_POST_DATA);
	}, [dispatch, isCreating]);

	useEffect(() => {
		if (isCreating) {
			return;
		}

		dispatch(loadPostAsync(requestServer, params.id));
	}, [dispatch, requestServer, params.id, isCreating]);

	return (
		<div className={className}>
			{isEditing || isCreating ? (
				<PostForm post={post} />
			) : (
				<>
					<PostContainer post={post} />
					<Comments comments={post.comments} postId={post.id} />
				</>
			)}
		</div>
	);
};

export const Post = styled(PostContain)`
	margin: 40px 0 120px;
	padding: 0 80px;
`;
