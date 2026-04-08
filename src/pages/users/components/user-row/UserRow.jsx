import { Icon } from '../../../../components';
import { TableRow } from '../table-row/TableRow';
import { useState } from 'react';
import { useServerRequest } from '../../../../hooks/use-server-request';
import PropTypes from 'prop-types';
import { PROP_TYPE } from '../../../../constants/prop-type.js';
import styled from 'styled-components';

const UserRowContainer = ({
	className,
	id,
	login,
	registeredAt,
	roleId: userRoleId,
	roles,
	onUserRemove,
}) => {
	const requestServer = useServerRequest();
	const [selectRoleId, setSelectRoleId] = useState(userRoleId);
	const [initialRoleId, setInitialRoleId] = useState(userRoleId);

	const onRoleChange = ({ target }) => {
		setSelectRoleId(Number(target.value));
	};

	const onRoleSave = (userId, newUserRoleId) => {
		requestServer('updateUserRole', userId, newUserRoleId).then(() =>
			setInitialRoleId(newUserRoleId),
		);
	};

	const isSaveButtonDisabled = selectRoleId === initialRoleId;

	return (
		<div className={className}>
			<TableRow border={true}>
				<div className="login-column">{login}</div>
				<div className="registered-at-column">{registeredAt}</div>
				<div className="role-column">
					<select value={selectRoleId} onChange={onRoleChange}>
						{roles.map(({ id: roleId, name: roleName }) => (
							<option value={roleId}>{roleName}</option>
						))}
					</select>
					<Icon
						id="fa-floppy-o"
						size="24px"
						margin=" 5px 10px 0"
						disabled={isSaveButtonDisabled}
						onClick={() => onRoleSave(id, selectRoleId)}
					/>
				</div>
			</TableRow>
			<Icon id="fa-trash-o" margin="0 0 0 10px" onClick={onUserRemove} />
		</div>
	);
};
export const UserRow = styled(UserRowContainer)`
	display: flex;
	margin-top: 10px;

	& select {
		font-size: 16px;
		height: 30px;
	}
`;
UserRow.propTypes = {
	id: PropTypes.string.isRequired,
	login: PropTypes.string.isRequired,
	registeredAt: PropTypes.string.isRequired,
	roleId: PROP_TYPE.ROLE_ID.isRequired,
	roles: PropTypes.arrayOf(PROP_TYPE.ROLE).isRequired,
	onUserRemove: PropTypes.func.isRequired,
};
