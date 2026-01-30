import styled from 'styled-components';

const IconContainer = ({ className, id }) => {
	return (
		<div className={className}>
			<i class={`fa ${id}`} aria-hidden="true"></i>
		</div>
	);
};

export const Icon = styled(IconContainer)`
	font-size: ${({ size = '24px' }) => size};
	margin: ${({ margin }) => margin};
`;
