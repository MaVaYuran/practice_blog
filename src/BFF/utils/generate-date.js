export const generateDate = () => {
	return new Date(Math.random() * 1000000000000 + 1888888888000)
		.toISOString()
		.substring(0, 16)
		.replace('T', ' ');
};
