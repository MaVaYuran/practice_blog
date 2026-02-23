import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../../../components';
import { useNavigate } from 'react-router';
import { CLOSE_MODAL, openModal, removePostAsync } from '../../../../actions';
import { useServerRequest } from '../../../../hooks/use-server-request';
import { selectUserRole } from '../../../../selectors';
import { ROLE } from '../../../../constants/role';
import { checkAccess } from '../../../../uitls/check-access';
import styled from 'styled-components';
import { PROP_TYPE } from '../../../../constants/prop-type';

const PostContainerContainer = ({ className, post }) => {
	const { id, title, publishedAt, imageUrl, content } = post;
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const userRole = useSelector(selectUserRole);

	const onPostRemove = (id) => {
		dispatch(
			openModal({
				text: 'Удалить пост?',
				onConfirm: () => {
					dispatch(removePostAsync(requestServer, id)).then(() => navigate('/'));
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		);
	};
	const isAdmin = checkAccess([ROLE.ADMIN], userRole);

	return (
		<div className={className}>
			<img src={imageUrl} alt="Here should be picture" />
			<h2>{title}</h2>
			<div className="content-panel">
				<div className="published-at">
					<Icon id="fa-calendar-o" margin="0 10px 0 0" inactive="true" />
					{publishedAt}
				</div>
				{isAdmin && (
					<div className="buttons">
						<Icon
							id="fa-pencil-square-o"
							margin="8px 20px 0 0"
							onClick={() => navigate(`/posts/${id}/edit`)}
						/>
						<Icon id="fa-trash-o" margin="8px 0 0" onClick={() => onPostRemove(id)} />
					</div>
				)}
			</div>
			<div className="post-text">{content}</div>
		</div>
	);
};

export const PostContainer = styled(PostContainerContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .content-panel {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin: -20px 0 20px;
		font-size: 18px;
	}

	& .published-at {
		display: flex;
		align-items: center;
	}

	& #fa-calendar-o {
		position: relative;
		top: -2px;
		font-size: 18px;
	}

	& .buttons {
		display: flex;
		font-size: 22px;
	}

	& .post-text {
		font-size: 18px;
	}
`;

PostContainer.propTypes = {
	post: PROP_TYPE.POST.isRequired,
};
