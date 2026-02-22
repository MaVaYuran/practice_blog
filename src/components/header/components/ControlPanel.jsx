import { styled } from 'styled-components';
import { Button, Icon } from '../../../components';
import { Link, useNavigate } from 'react-router';
import { ROLE } from '../../../constants/role';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserLogin, selectUserRole, selectUserSession } from '../../../selectors';
import { logout } from '../../../actions';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
	align-items: center;
`;

const StyledIcon = styled.div`
	&:hover {
		cursor: pointer;
	}
`;

const Username = styled.div`
	font-weight: bold;
	font-size: 18px;
`;

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);

	const onLogout = () => {
		dispatch(logout(session));
		sessionStorage.removeItem('userData');
	};

	return (
		<div className={className}>
			<RightAligned>
				{roleId === ROLE.GUEST ? (
					<Button>
						<Link to="/login">Войти</Link>
					</Button>
				) : (
					<>
						<Username>{login}</Username>
						<Icon id="fa-sign-out" margin="0 0 0 10px" onClick={onLogout} />
					</>
				)}
			</RightAligned>
			<div className="row">
				<RightAligned>
					<Icon id="fa-backward" margin="10px 0 0 0" onClick={() => navigate(-1)} />
					{roleId === ROLE.ADMIN && (
						<>
							<Link to="/post">
								<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
							</Link>
							<Link to="users">
								<Icon id="fa-users" margin="10px 0 0 16px" />
							</Link>
						</>
					)}
				</RightAligned>
			</div>
		</div>
	);
};

export const ControlPanel = styled(ControlPanelContainer)`
	& .row {
		display: flex;
		justify-content: center;
	}
`;
