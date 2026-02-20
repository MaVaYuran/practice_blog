/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useMemo } from 'react';
import { PostCard, Pagination, Search } from './components';
import styled from 'styled-components';
import { useServerRequest } from '../../hooks/use-server-request';
import { PAGINATION_LIMIT } from '../../BFF/constants/pagination-limit';
import { debounce } from './utils/debounce';

const MainContainer = ({ className }) => {
	const requestServer = useServerRequest();
	const [page, setPage] = useState(1);
	const [posts, setPosts] = useState([]);
	const [lastPage, setLastPage] = useState(null);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [shouldSearch, setShouldSearch] = useState(false);

	useEffect(() => {
		requestServer('fetchPosts', searchPhrase, page, PAGINATION_LIMIT).then(
			(loadedPosts) => {
				setPosts(loadedPosts.res.posts);
				setLastPage(loadedPosts.res.lastPage);
			},
		);
	}, [requestServer, page, shouldSearch]);

	const delayedSearch = useMemo(() => debounce(setShouldSearch, 2000), []);

	const onChange = ({ target }) => {
		setSearchPhrase(target.value);
		delayedSearch(!shouldSearch);
	};

	return (
		<div className={className}>
			<div className="posts-and-search">
				<Search onChange={onChange} searchPhrase={searchPhrase} />
				{posts.length ? (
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
				) : (
					<h3 className="no-posts">Статьи не найдены</h3>
				)}
			</div>
			{lastPage > 1 && <Pagination setPage={setPage} page={page} lastPage={lastPage} />}
		</div>
	);
};

export const Main = styled(MainContainer)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;

	& .posts-and-search {
		min-height: 65vh;
	}
	& .post-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-start;
		gap: 40px;
		margin: 0 40px;
	}

	& .no-posts {
		text-align: center;
	}
`;
