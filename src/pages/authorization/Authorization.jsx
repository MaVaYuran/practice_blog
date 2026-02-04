import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { server } from '../../BFF';
import { useEffect, useState } from 'react';
import { Button, Input } from '../../components';
import { Link } from 'react-router';
import styled from 'styled-components';
import { setUser } from '../../actions';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { selectUserRole } from '../../selectors';
import { ROLE } from '../../BFF/constants/role';
import { Navigate } from 'react-router';

const authFormSchema = yup.object().shape({
	login: yup
		.string()
		.required('Field login required')
		.matches(/^[\w_]+$/, 'Для логина можно использовать только цифры, буквы и символ _')
		.min(3, 'Минимальная длина логина 3 символа')
		.max(20, 'Максимальная длина логина 20 символов'),
	password: yup
		.string()
		.matches(
			/^[\w%#]+$/,
			'Для пароля можно использовать только цифры, буквы и символы % #',
		)
		.min(6, 'Минимальная длина пароля 6 символов')
		.max(30, 'Максимальная длина пароля 30 символов'),
});

const StyledLink = styled(Link)`
	text-align: center;
	text-decoration: underline;
	font-size: 18px;
	margin: 20px 0;
`;

const ErrorMessage = styled.div`
	background-color: #fba6a6;
	margin-top: 15px;
	padding: 10px;
	text-align: center;
`;

export const AuthorizationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},
		resolver: yupResolver(authFormSchema),
	});

	const [serverError, setServerError] = useState(null);
	const dispatch = useDispatch();
	const store = useStore();
	const roleId = useSelector(selectUserRole);

	useEffect(() => {
		let currentWasLogout = store.getState().app.wasLogout;

		return store.subscribe(() => {
			let previuosWasLogout = currentWasLogout;
			currentWasLogout = store.getState().app.wasLogout;

			if (previuosWasLogout !== currentWasLogout) reset();
		});
	}, [reset, store]);

	const onSubmit = ({ login, password }) => {
		server.authorize(login, password).then(({ error, res }) => {
			if (error) {
				setServerError(`Ошибка запроса: ${error}`);
				return;
			}
			dispatch(setUser(res));
		});
	};

	const formError = errors?.login?.message || errors?.password?.message;

	const errorMessage = formError || serverError;

	if (roleId !== ROLE.GUEST) {
		return <Navigate to="/" />;
	}

	return (
		<div className={className}>
			<h2>Авторизация</h2>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input
					type="text"
					placeholder="Login..."
					{...register('login', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Password..."
					{...register('password', { onChange: () => setServerError(null) })}
				/>

				<Button type="submit" disabled={!!formError}>
					Авторизоваться
				</Button>
				{errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
				<StyledLink to="/register">Зарегистрироваться</StyledLink>
			</form>
		</div>
	);
};

export const Authorization = styled(AuthorizationContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;

	& > form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`;
