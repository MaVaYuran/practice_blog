import { transformUser } from '../transformers/user-transformer';

export const getUsers = () =>
	fetch('http://localhost:3000/users')
		.then((loadedUsers) => loadedUsers.json())
		.then((resUsers) =>
			resUsers.map((user) => {
				return transformUser(user);
			}),
		);
