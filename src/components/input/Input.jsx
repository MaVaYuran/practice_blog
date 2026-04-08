import styled from 'styled-components';
import PropTypes from 'prop-types';

const InputContainer = ({ className, width, ...props }) => {
	return <input className={className} {...props} />;
};

export const Input = styled(InputContainer)`
	height: 40px;
	width: ${({ width = '100%' }) => width};
	padding: 10px;
	margin: 0 0 10px;
	font-size: 18px;
	border: 1px solid #000;
`;

Input.propTypes = {
	width: PropTypes.string,
};
