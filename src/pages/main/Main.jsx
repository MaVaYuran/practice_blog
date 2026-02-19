import { useState, useEffect } from 'react';
import { PostCard, Pagination } from './components';
import styled from 'styled-components';
import { useServerRequest } from '../../hooks/use-server-request';
import { PAGINATION_LIMIT } from '../../BFF/constants/pagination-limit';

const MainContainer = ({ className }) => {
	const requestServer = useServerRequest();
	const [page, setPage] = useState(1);
	const [posts, setPosts] = useState([]);
	const [lastPage, setLastPage] = useState(null);

	useEffect(() => {
		requestServer('fetchPosts', page, PAGINATION_LIMIT).then((loadedPosts) => {
			setPosts(loadedPosts.res.posts);
			setLastPage(loadedPosts.res.lastPage);
		});
	}, [requestServer, page]);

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
			<Pagination setPage={setPage} page={page} lastPage={lastPage} />
		</div>
	);
};

export const Main = styled(MainContainer)`
	margin-bottom: 120px;

	& .post-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-evenly;
	}
`;
