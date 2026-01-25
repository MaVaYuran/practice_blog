import { useState } from 'react';
import styled from 'styled-components';

const Div = styled.div`
	text-align: center;
`;

function App() {
	return (
		<Div>
			<i className="fa fa-camera-retro"></i>
			<div>123</div>
			<i className="fa fa-calendar fa-5x"></i>
		</Div>
	);
}

export default App;
