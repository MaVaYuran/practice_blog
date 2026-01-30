import { styled } from 'styled-components';
import { Icon } from '../../icon/Icon';
import { Link, useNavigate } from 'react-router';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
`;

const Button = styled.button`
	font-size: 18px;
	height: 32px;
	width: 100px;
	cursor: pointer;
`;

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate();

	return (
		<div className={className}>
			<RightAligned>
				<Link to="/login">
					<Button>Войти</Button>
				</Link>
			</RightAligned>
			<RightAligned>
				<span onClick={() => navigate(-1)}>
					<Icon id="fa-backward" margin="10px 0 0 0" />
				</span>
				<Link to="/post">
					<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
				</Link>
				<Link to="users">
					<Icon id="fa-users" margin="10px 0 0 16px" />
				</Link>
			</RightAligned>
		</div>
	);
};

export const ControlPanel = styled(ControlPanelContainer)``;
