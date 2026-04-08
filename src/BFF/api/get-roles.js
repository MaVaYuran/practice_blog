export const getRoles = async () => {
	const roles = await fetch('http://localhost:3000/roles').then((loadedRoles) =>
		loadedRoles.json(),
	);
	return roles;
};
