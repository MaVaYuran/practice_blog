import { useState, useEffect } from 'react';
import { PostCard } from './components';
import styled from 'styled-components';
import { useServerRequest } from '../../hooks/use-server-request';

const MainContainer = ({ className }) => {
	const requestServer = useServerRequest();
	const [posts, setPosts] = useState([]);

	useEffect(() => {
		requestServer('fetchPosts').then((loadedPosts) => {
			if (loadedPosts.error) {
				return;
			}
			setPosts(loadedPosts.res);
		});
	}, [requestServer]);
	return (
		<div className={className}>
			<div className="post-list">
				{posts.map(({ id, title, publishedAt, commentsCount, imageUrl }) => (
					<PostCard
						key={id}
						id={id}
						title={title}
						imageUrl={imageUrl}
						publishedAt={publishedAt}
						commentsCount={commentsCount}
					/>
				))}
			</div>
		</div>
	);
};

export const Main = styled(MainContainer)`
	& .post-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-evenly;
		margin-bottom: 120px;
	}
`;
