import { Icon } from '../../../../../components';
import { useDispatch, useSelector } from 'react-redux';
import { useServerRequest } from '../../../../../hooks/use-server-request';
import { CLOSE_MODAL, openModal, removeCommentAsync } from '../../../../../actions';
import { checkAccess } from '../../../../../uitls/check-access';
import { ROLE } from '../../../../../constants/role';
import { selectUserRole } from '../../../../../selectors';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const CommentContainer = ({ className, postId, id, author, content, publishedAt }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const roleId = useSelector(selectUserRole);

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

	const isAdminOrModerator = checkAccess([ROLE.ADMIN, ROLE.MODERATOR], roleId);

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
			{isAdminOrModerator && (
				<Icon
					id="fa-trash-o"
					size="21px"
					margin="0 0 0 10px"
					onClick={() => onCommentRemove(id)}
				/>
			)}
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

Comment.propTypes = {
	posIid: PropTypes.string.isRequired,
	id: PropTypes.string.isRequired,
	author: PropTypes.string.isRequired,
	content: PropTypes.string.isRequired,
	publishedAt: PropTypes.string.isRequired,
};
