import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Button } from '../../../../components';

const PaginationContainer = ({ className, setPage, page, lastPage }) => {
	return (
		<div className={className}>
			<Button onClick={() => setPage(1)} disabled={page === 1}>
				В начало
			</Button>
			<Button onClick={() => setPage(page - 1)} disabled={page === 1}>
				&lt;
			</Button>
			<div className="current-page">Страница: {page}</div>
			<Button onClick={() => setPage(page + 1)} disabled={page === lastPage}>
				&gt;
			</Button>
			<Button onClick={() => setPage(lastPage)} disabled={page === lastPage}>
				В конец
			</Button>
		</div>
	);
};

export const Pagination = styled(PaginationContainer)`
	display: flex;
	padding: 0 35px;

	justify-content: center;
	margin: 20px 0;

	& button {
		margin: 0 5px;
		background-color: white;
	}

	& .current-page {
		height: 32px;
		width: 100%;
		text-align: center;
		line-height: 26px;
		font-size: 18px;
		margin: 0 5px;
		border: 1px solid #333;
		background-color: white;
	}
`;
Pagination.propTypes = {
	setPage: PropTypes.func.isRequired,
	page: PropTypes.number.isRequired,
	lastPage: PropTypes.number.isRequired,
};
