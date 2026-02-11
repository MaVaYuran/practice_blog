import styled from 'styled-components';

const DIV = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const Content = ({ children, error }) =>
	error ? (
		<DIV>
			<h2>Ошибка</h2>
			<div>{error}</div>
		</DIV>
	) : (
		children
	);
