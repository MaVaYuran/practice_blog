export const getUser = async (loginToFind) =>
	fetch(`http://localhost:3000/users?login=${loginToFind}`)
		.then((loadedUser) => loadedUser.json())
		//получаем массив пользователей и извлекаем
		.then(([loadedUser]) => loadedUser);
