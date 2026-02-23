import PropTypes from 'prop-types';
import { Icon } from '../../../../components';
import { Link } from 'react-router';
import styled from 'styled-components';

const PostCardContainer = ({
	className,
	id,
	title,
	publishedAt,
	commentsCount,
	imageUrl,
}) => {
	return (
		<div className={className}>
			<Link to={`/posts/${id}`}>
				<img src={imageUrl} alt="Foto must be here" />
				<div className="post-card-footer">
					<h4>{title}</h4>
					<div className="post-card-info">
						<div className="published-at">
							<Icon id="fa-calendar-o" inactive={true} margin="0 7px 0 0" size="18px" />
							{publishedAt}
						</div>
						<div className="comments-count">
							<Icon id="fa-comment-o" inactive={true} margin="0 7px 0 0" size="18px" />
							{commentsCount}
						</div>
					</div>
				</div>
			</Link>
		</div>
	);
};

export const PostCard = styled(PostCardContainer)`
	display: flex;
	flex-direction: column;
	width: 280px;

	background-color: white;
	border: 1px solid #222;

	& img {
		display: block;
	}

	& h4 {
		margin: 0;
		padding: 5px;
	}

	& .post-card-footer {
		border-top: 1px solid #222;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	& .post-card-info {
		display: flex;
		justify-content: space-between;
		padding: 5px;
	}

	& .published-at {
		display: flex;
	}

	& .comments-count {
		display: flex;
	}
`;
PostCard.propTypes = {
	id: PropTypes.string.isRequired,
	title: PropTypes.string.isRequired,
	publishedAt: PropTypes.string.isRequired,
	commentsCount: PropTypes.number.isRequired,
	imageUrl: PropTypes.string.isRequired,
};
