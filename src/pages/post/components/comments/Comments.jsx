import PropTypes from 'prop-types';
import { useState } from 'react';
import { Comment } from './components';
import { Icon } from '../../../../components';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserId, selectUserRole } from '../../../../selectors';
import { useServerRequest } from '../../../../hooks/use-server-request';
import { addCommentAsync } from '../../../../actions';
import { ROLE } from '../../../../constants/role';
import { checkAccess } from '../../../../uitls/check-access';
import styled from 'styled-components';
import { PROP_TYPE } from '../../../../constants/prop-type';

const CommentsContainer = ({ className, comments, postId }) => {
	const [newComment, setNewComment] = useState('');

	const dispatch = useDispatch();
	const userId = useSelector(selectUserId);
	const requestServer = useServerRequest();
	const userRole = useSelector(selectUserRole);

	const onNewCommentAdd = (userId, postId, content) => {
		dispatch(addCommentAsync(requestServer, userId, postId, content));
		setNewComment('');
	};

	const isNotGuest = checkAccess([ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER], userRole);

	return (
		<div className={className}>
			{isNotGuest && (
				<div className="new-comment">
					<textarea
						name="comment"
						value={newComment}
						placeholder="Комментарий..."
						onChange={({ target }) => setNewComment(target.value)}
					></textarea>
					<Icon
						id="fa-paper-plane-o"
						onClick={() => onNewCommentAdd(userId, postId, newComment)}
						margin=" 0 0 0 10px"
					/>
				</div>
			)}
			<div className="comments">
				{comments.map(({ id, author, content, publishedAt }) => (
					<Comment
						key={id}
						postId={postId}
						id={id}
						author={author}
						content={content}
						publishedAt={publishedAt}
					/>
				))}
			</div>
		</div>
	);
};

export const Comments = styled(CommentsContainer)`
	display: flex;
	flex-direction: column;
	width: 580px;
	margin: 20px auto;

	& .new-comment {
		display: flex;
		margin: 20px 0;
		width: 100%;
	}

	& .new-comment textarea {
		width: 550px;
		height: 120px;
		resize: none;
		font-size: 18px;
	}
`;
Comments.propTypes = {
	comments: PropTypes.arrayOf(PROP_TYPE.COMMENT).isRequired,
	postId: PropTypes.string.isRequired,
};
