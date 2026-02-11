export const transformUser = (loadedUser) => ({
	id: loadedUser.id,
	login: loadedUser.login,
	registeredAt: loadedUser.registered_at,
	password: loadedUser.password,
	roleId: loadedUser.role_id,
});
