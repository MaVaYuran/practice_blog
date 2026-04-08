import PropTypes from 'prop-types';
import { Icon, Input } from '../../../../components';
import styled from 'styled-components';

const SearchContainer = ({ className, searchPhrase, onChange }) => {
	return (
		<div className={className}>
			<Input value={searchPhrase} onChange={onChange} placeholder="Найти статью..." />
			<Icon inactive={true} id="fa-search" />
		</div>
	);
};

export const Search = styled(SearchContainer)`
	display: flex;
	height: 36px;
	width: 400px;
	margin: 30px auto;

	& i {
		transform: translateX(-30px);
		font-size: 20px;
	}
	& input {
		padding-right: 36px;
	}
`;
Search.propTypes = {
	searchPhrase: PropTypes.string,
	onChange: PropTypes.func.isRequired,
};
