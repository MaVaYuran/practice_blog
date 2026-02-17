import styled from 'styled-components';
import { Icon } from '../../../../../components';
import { useDispatch } from 'react-redux';
import { useServerRequest } from '../../../../../hooks/use-server-request';
import { CLOSE_MODAL, openModal, removeCommentAsync } from '../../../../../actions';

const CommentContainer = ({ className, postId, id, author, content, publishedAt }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();

	const onCommentRemove = (id) => {
		dispatch(
			openModal({
				text: 'Удалить комментарий?',
				onConfirm: () => {
					dispatch(removeCommentAsync(requestServer, postId, id));
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		);
	};

	return (
		<div className={className}>
			<div className="comment">
				<div className="info-panel">
					<div className="author">
						<Icon id="fa-user-circle-o" size="18px" inactive="true" />
						{author}
					</div>
					<div className="published-at">
						<Icon id="fa-calendar-o" size="18px" margin="0 10px 0 0" inactive="true" />
						{publishedAt}
					</div>
				</div>
				<div className="comment-text">{content}</div>
			</div>
			<Icon
				id="fa-trash-o"
				size="21px"
				margin="0 0 0 10px"
				onClick={() => onCommentRemove(id)}
			/>
		</div>
	);
};

export const Comment = styled(CommentContainer)`
	display: flex;
	margin-top: 10px;
	width: 100%;

	& .comment {
		border: 1px solid black;
		width: 550px;
		padding: 5px 10px;
	}

	& .info-panel {
		display: flex;
		justify-content: space-between;
	}

	& .published-at {
		display: flex;
	}
	& .author {
		display: flex;
	}
`;
