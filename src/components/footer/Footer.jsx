import { useEffect, useState } from 'react';
import styled from 'styled-components';

const accessKey = import.meta.env.VITE_YANDEX_WEATHER_KEY;

const FooterContainer = ({ className }) => {
	const [temp, setTemp] = useState('');
	const [city, setCity] = useState('');
	const [condition, setCondition] = useState('');
	useEffect(() => {
		fetch('https://api.weather.yandex.ru/v2/forecast?lat=53.9000&lon=27.3400', {
			headers: {
				'X-Yandex-Weather-Key': accessKey,
				'Accept-Language': 'ru-RU',
			},
		})
			.then((response) => response.json())
			.then((json) => {
				setTemp(json.fact.temp);
				setCity(json.info.tzinfo.name);
				setCondition(json.fact.condition);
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
`;
