import { useEffect, useLayoutEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectPost } from '../../selectors';
import { useMatch, useParams } from 'react-router';
import { useServerRequest } from '../../hooks/use-server-request';
import { loadPostAsync, RESET_POST_DATA } from '../../actions';
import { PostContainer, Comments, PostForm } from './components';
import { Error } from '../../components';
import { PrivateContent } from '../../components/private-content/PrivateContent';
import { ROLE } from '../../constants/role';
import styled from 'styled-components';

const PostContain = ({ className }) => {
	const [error, setError] = useState(null);
	const dispatch = useDispatch();
	const params = useParams();
	const isCreating = !!useMatch('/post');
	const isEditing = !!useMatch('/posts/:id/edit');
	const requestServer = useServerRequest();
	const post = useSelector(selectPost);
	const [isLoading, setIsLoading] = useState(true);

	useLayoutEffect(() => {
		dispatch(RESET_POST_DATA);
	}, [dispatch, isCreating]);

	useEffect(() => {
		if (isCreating) {
			setIsLoading(false);
			return;
		}

		dispatch(loadPostAsync(requestServer, params.id)).then((postData) => {
			setError(postData.error);
			setIsLoading(false);
		});
	}, [dispatch, requestServer, params.id, isCreating]);

	if (isLoading) {
		return null;
	}

	const SpecificPostPage =
		isEditing || isCreating ? (
			<PrivateContent access={[ROLE.ADMIN]} serverError={error}>
				<div className={className}>
					<PostForm post={post} />
				</div>
			</PrivateContent>
		) : (
			<div className={className}>
				<PostContainer post={post} />
				<Comments comments={post.comments} postId={post.id} />
			</div>
		);

	return error ? <Error error={error} /> : SpecificPostPage;
};

export const Post = styled(PostContain)`
	margin: 40px 0 120px;
	padding: 0 80px;
`;
