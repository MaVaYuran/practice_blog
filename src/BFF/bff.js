import { addUser } from './add-user';
import { getUser } from './get-user';
import { createSession } from './create-session';

export const server = {
	async authorize(authLogin, authPassword) {
		const user = await getUser(authLogin);

		if (!user) {
			return {
				error: 'Такой пользователь не найден ',
				res: null,
			};
		}

		if (user.password !== authPassword) {
			return { error: 'Неверный пароль', res: null };
		}

		return {
			error: null,
			res: createSession(user.role_id),
		};
	},

	async register(regLogin, regPassword) {
		const user = await getUser(regLogin);

		if (user) {
			return {
				err: 'Пользователь с таким логином уже существует',
				res: null,
			};
		}

		await addUser(regLogin, regPassword);

		return {
			err: null,
			res: createSession(user.role_id),
		};
	},
};
