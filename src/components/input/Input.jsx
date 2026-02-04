import styled from 'styled-components';

const InputContainer = ({ className, ...props }) => {
	return <input className={className} {...props} />;
};

export const Input = styled(InputContainer)`
	height: 40px;
	width: 100%;
	padding: 10px;
	margin: 0 0 10px;
	font-size: 18px;
	border: 1px solid #000;
`;
