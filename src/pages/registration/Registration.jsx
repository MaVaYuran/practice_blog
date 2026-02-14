import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import * as yup from 'yup';
import { Button, Input, AuthFormError } from '../../components';
import { server } from '../../BFF';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../../actions';
import { ROLE } from '../../constants/role';
import { Navigate } from 'react-router';
import { selectUserRole } from '../../selectors';
import { useResetForm } from '../../hooks/use-reset-form';

const regFormSchema = yup.object().shape({
	login: yup
		.string()
		.required('Обязательное поле')
		.matches(/^[\w_]+$/, 'Логин может содержать только буквы, цифры и знак _')
		.min(3, 'Минимальная длина логина 3 символа')
		.max(20, 'Максимальная длина логина 20 символов'),
	password: yup
		.string()
		.required('Обязательное поле')
		.matches(/^[\w%#]+$/, 'Пароль может содержать только буквы, цифры и символы # %')
		.min(6, 'Минимальная длина пароля 6 символов')
		.max(30, 'Максимальная длина пароля 30 символов'),
	passcheck: yup
		.string()
		.required()
		.oneOf([yup.ref('password'), null], 'Пароли не совпадают'),
});

const RegistrationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
			passcheck: '',
		},
		resolver: yupResolver(regFormSchema),
	});

	useResetForm(reset);

	const [serverError, setServerError] = useState(null);
	const dispatch = useDispatch();

	const onSubmit = ({ login, password }) => {
		server.register(login, password).then(({ error, res }) => {
			if (error) {
				setServerError(`Ошибка запроса: ${error}`);
				return;
			}
			dispatch(setUser(res));
			sessionStorage.setItem('userData', JSON.stringify(res));
		});
	};

	const formError =
		errors?.login?.message || errors?.password?.message || errors?.passcheck?.message;
	const errorMessage = formError || serverError;

	const roleId = useSelector(selectUserRole);
	if (roleId !== ROLE.GUEST) {
		return <Navigate to="/" />;
	}

	return (
		<div className={className}>
			<h2>Регистрация</h2>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input
					type="text"
					placeholer="Login..."
					{...register('login', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholer="Password..."
					{...register('password', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholer="Repeat password..."
					{...register('passcheck', { onChange: () => setServerError(null) })}
				/>
				<Button type="submit" disabled={!!formError}>
					Зарегистрироваться
				</Button>
				{errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
			</form>
		</div>
	);
};

export const Registration = styled(RegistrationContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;

	& > form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`;
