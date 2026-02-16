import { Icon } from '../../../../components';
import { useNavigate } from 'react-router';
import styled from 'styled-components';

const PostContainerContainer = ({ className, post }) => {
	const { id, title, publishedAt, imageUrl, content } = post;
	const navigate = useNavigate();

	return (
		<div className={className}>
			<img src={imageUrl} alt="Here should be picture" />
			<h2>{title}</h2>
			<div className="content-panel">
				<div className="published-at">
					<Icon id="fa-calendar-o" margin="0 10px 0 0" />
					{publishedAt}
				</div>
				<div className="buttons">
					<Icon
						id="fa-pencil-square-o"
						margin="8px 20px 0 0"
						onClick={() => navigate(`/posts/${id}/edit`)}
					/>
					<Icon id="fa-trash-o" margin="8px 0 0" />
				</div>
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
