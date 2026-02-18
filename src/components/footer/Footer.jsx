import { useEffect, useState } from 'react';
import styled from 'styled-components';

const accessKey = import.meta.env.VITE_OPENWEATHER_KEY;

const FooterContainer = ({ className }) => {
	const [temp, setTemp] = useState('');
	const [city, setCity] = useState('');
	const [condition, setCondition] = useState('');
	useEffect(() => {
		fetch(
			`https://api.openweathermap.org/data/2.5/weather?lat=53.9&lon=27.5667&appid=${accessKey}&units=metric&lang=ru`,
		)
			.then((response) => response.json())
			.then((json) => {
				setTemp(Math.round(json.main.temp));
				setCity(json.name);
				setCondition(json.weather[0].description);
			});
	}, []);

	return (
		<div className={className}>
			<div>
				<div>Блог веб-разработчика</div>
				<div>web@developer.by</div>
			</div>
			<div>
				<div>
					{city} {new Date().toLocaleString('ru', { day: 'numeric', month: 'long' })}
				</div>
				<div>
					{temp} градусов, {condition}
				</div>
			</div>
		</div>
	);
};

export const Footer = styled(FooterContainer)`
	position: fixed;
	bottom: 0;
	display: flex;
	justify-content: space-between;
	aligh-items: center;
	height: 120px;
	box-shadow: 0 2px 16px #111;
	width: 1000px;
	padding: 20px 40px;
	background-color: #efefef;
	font-weight: bold;
	z-index: 20;
`;
