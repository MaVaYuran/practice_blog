import styled from 'styled-components';

import { Logo, ControlPanel } from './components';

const Description = styled.div`
	font-style: italic;
`;

const HeaderContainer = ({ className }) => {
	return (
		<header className={className}>
			<Logo />
			<Description>
				Веб-технологии
				<br />
				Написание кода
				<br />
				Разбор ошибок
			</Description>
			<ControlPanel />
		</header>
	);
};

export const Header = styled(HeaderContainer)`
	display: flex;
	justify-content: space-between;
	position: fixed;
	top: 0;
	background-color: #efefef;
	width: 1000px;
	height: 120px;
	padding: 20px 40px;
	box-shadow: 0 -2px 16px #111;
	z-index: 20;
`;
